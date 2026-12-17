import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { Job } from 'bullmq';
import { bulk_insert_entity_records } from '@vyapti/core';
import { normalize_gdp_grid_csv } from '@vyapti/investment-function-registry';
import { parse_file_content_to_records } from '@vyapti/function-registry';
import {
    bindUpdateProcessStatus,
    getFileById,
    getFileMetaByFileId,
    PROCESS_STATUS,
    runWithProcessStatus,
} from '@vyapti/core/file-ingest-tool-utils';
import { downloadFileBuffer } from '@vyapti/file-storage';
import { readString } from '@vulcan/shared/utils/record-readers';

type IngestGdpFileJobData = {
    process_id: number;
    file_id: number;
};

const INGEST_GDP_FILE_QUEUE = 'data_ingestion_ingest_gdp_file';
const INGEST_GDP_FILE_JOB = 'file_ingest_protocol_ingest_gdp_file_data';

@Processor(INGEST_GDP_FILE_QUEUE)
export class IngestGdpFileWorker extends WorkerHost {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {
        super();
    }

    async process(job: Job<IngestGdpFileJobData>): Promise<void> {
        if (job.name !== INGEST_GDP_FILE_JOB) {
            return;
        }

        const updateProcessStatusForJob = bindUpdateProcessStatus({
            dataSource: this.dataSource,
        });

        await runWithProcessStatus({
            job: job,
            task: this.runIngestGdpFile.bind(this),
            updateProcessStatus: updateProcessStatusForJob,
            runningStatus: PROCESS_STATUS.RUNNING,
            successStatus: PROCESS_STATUS.SUCCESS,
            failedStatus: PROCESS_STATUS.FAILED,
        });
    }

    private async runIngestGdpFile(
        job: Job<IngestGdpFileJobData>,
    ): Promise<Record<string, unknown>> {
        const { file_id: fileId } = job.data;

        const file = await getFileById({
            fileId: fileId,
            dataSource: this.dataSource,
        });
        const fileMeta = await getFileMetaByFileId({
            fileId: fileId,
            dataSource: this.dataSource,
        });
        const storagePath = readString(fileMeta, 'storage_path');
        const bucketName = readString(fileMeta, 'bucket_name');
        const fileBuffer = await downloadFileBuffer({
            storagePath: storagePath,
            bucketName: bucketName,
        });
        const fileContent = fileBuffer.toString('utf-8');

        // generated tool_details chain
        let gdp_csv = normalize_gdp_grid_csv({ text: fileContent });
        let parsed_records = parse_file_content_to_records({
            text: gdp_csv,
            file: file,
            fileMeta: fileMeta,
        });

        await bulk_insert_entity_records({
            dataSource: this.dataSource,
            entityName: 'gdp_reading',
            data: parsed_records,
        });

        return {
            file_id: fileId,
            file_name: readString(file, 'file_name'),
            ingested_record_count: Array.isArray(parsed_records)
                ? parsed_records.length
                : 1,
        };
    }
}

export { INGEST_GDP_FILE_QUEUE, INGEST_GDP_FILE_JOB };
