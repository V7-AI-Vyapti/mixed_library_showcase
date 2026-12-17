import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { Job } from 'bullmq';
import {
    http_request,
    head_records,
    rename_fields,
    select_fields,
} from '@vyapti/function-registry';
import { build_pathway_steps } from '@vyapti/vridhi-function-registry';
import {
    bindUpdateProcessStatus,
    PROCESS_STATUS,
    runWithProcessStatus,
} from '@vyapti/core/file-ingest-tool-utils';
import { bulk_insert_entity_records } from '@vyapti/core';

type IngestExternalUsersJobData = {
    process_id: number;
    request_payload: Record<string, unknown>;
};

const INGEST_EXTERNAL_USERS_3_QUEUE = 'api_ingest_ingest_external_users_3';
const INGEST_EXTERNAL_USERS_3_JOB =
    'api_ingest_protocol_ingest_external_users_data';

@Processor(INGEST_EXTERNAL_USERS_3_QUEUE)
export class IngestExternalUsersWorker extends WorkerHost {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {
        super();
    }

    async process(job: Job<IngestExternalUsersJobData>): Promise<void> {
        if (job.name !== INGEST_EXTERNAL_USERS_3_JOB) {
            return;
        }

        const updateProcessStatusForJob = bindUpdateProcessStatus({
            dataSource: this.dataSource,
        });

        await runWithProcessStatus({
            job: job,
            task: this.runIngestExternalUsers.bind(this),
            updateProcessStatus: updateProcessStatusForJob,
            runningStatus: PROCESS_STATUS.RUNNING,
            successStatus: PROCESS_STATUS.SUCCESS,
            failedStatus: PROCESS_STATUS.FAILED,
        });
    }

    private async runIngestExternalUsers(
        job: Job<IngestExternalUsersJobData>,
    ): Promise<Record<string, unknown>> {
        const response = await http_request({
            url: 'https://jsonplaceholder.typicode.com/users',
            method: 'GET',
        });

        // generated tool_details chain
        let api_rows = head_records({
            records: (Array.isArray(response) ? response : []) as Record<
                string,
                unknown
            >[],
            limit: 20,
        });
        let renamed_rows = rename_fields({
            records: api_rows,
            mapping: {
                id: 'external_id',
                name: 'full_name',
                email: 'email',
                phone: 'phone',
                website: 'website',
            },
        });
        let shaped_rows = build_pathway_steps({
            records: renamed_rows,
            parent_id_field: 'external_id',
        });
        let selected_rows = select_fields({
            records: shaped_rows,
            fields: ['external_id', 'full_name', 'email', 'phone', 'website'],
        });

        await bulk_insert_entity_records({
            dataSource: this.dataSource,
            entityName: 'external_user',
            data: selected_rows,
        });
        const ingestedRecordCount = Array.isArray(selected_rows)
            ? selected_rows.length
            : 1;
        return {
            process_id: job.data.process_id,
            result: selected_rows,
            ingested_record_count: ingestedRecordCount,
        };
    }
}

export { INGEST_EXTERNAL_USERS_3_QUEUE, INGEST_EXTERNAL_USERS_3_JOB };
