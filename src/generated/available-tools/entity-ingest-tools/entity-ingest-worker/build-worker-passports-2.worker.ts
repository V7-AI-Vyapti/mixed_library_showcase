import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { Job } from 'bullmq';
import { bulk_insert_entity_records } from '@vyapti/core';
import { build_skill_passport } from '@vyapti/vridhi-function-registry';
import { add_constant_field } from '@vyapti/function-registry';
import {
    bindUpdateProcessStatus,
    entityRecordsToDictList,
    getAllEntityRecords,
    PROCESS_STATUS,
    runWithEntityIngestProcessStatus,
} from '@vyapti/core/entity-ingest-tool-utils';

type BuildWorkerPassportsJobData = {
    process_id: number;
    source_entity_name: string;
    limit: number | undefined;
};

const BUILD_WORKER_PASSPORTS_QUEUE = 'data_ingestion_build_worker_passports';
const BUILD_WORKER_PASSPORTS_JOB =
    'entity_ingest_protocol_build_worker_passports_data';

@Processor(BUILD_WORKER_PASSPORTS_QUEUE)
export class BuildWorkerPassportsWorker extends WorkerHost {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {
        super();
    }

    async process(job: Job<BuildWorkerPassportsJobData>): Promise<void> {
        if (job.name !== BUILD_WORKER_PASSPORTS_JOB) {
            return;
        }

        const updateProcessStatusForJob = bindUpdateProcessStatus({
            dataSource: this.dataSource,
        });

        await runWithEntityIngestProcessStatus({
            job: job,
            task: this.runBuildWorkerPassports.bind(this),
            updateProcessStatus: updateProcessStatusForJob,
            runningStatus: PROCESS_STATUS.RUNNING,
            successStatus: PROCESS_STATUS.SUCCESS,
            failedStatus: PROCESS_STATUS.FAILED,
        });
    }

    private async runBuildWorkerPassports(
        job: Job<BuildWorkerPassportsJobData>,
    ): Promise<Record<string, unknown>> {
        const { source_entity_name: sourceEntityName, limit } = job.data;

        const sourceEntityRecords = await getAllEntityRecords({
            entityName: 'worker',
            dataSource: this.dataSource,
            limit: limit,
        });
        let records = entityRecordsToDictList({ records: sourceEntityRecords });

        // generated tool_details chain
        let passport_rows = build_skill_passport({
            records: records,
            skills: [],
            experiences: [],
            qualifications: [],
        });
        let stamped_rows = add_constant_field({
            records: passport_rows,
            field: 'source',
            value: 'entity_ingest',
        });

        await bulk_insert_entity_records({
            dataSource: this.dataSource,
            entityName: 'skill_passport',
            data: stamped_rows,
        });

        return {
            source_entity_name: sourceEntityName,
            source_record_count: sourceEntityRecords.length,
            ingested_record_count: Array.isArray(stamped_rows)
                ? stamped_rows.length
                : 1,
        };
    }
}

export { BUILD_WORKER_PASSPORTS_QUEUE, BUILD_WORKER_PASSPORTS_JOB };
