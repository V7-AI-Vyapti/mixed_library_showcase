import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { Job } from 'bullmq';
import { build_one_worker_pathway } from '@vyapti/vridhi-function-registry';
import {
    bindUpdateProcessStatus,
    PROCESS_STATUS,
    runWithProcessStatus,
} from '@vyapti/core/file-ingest-tool-utils';

type BuildWorkerPathwayJobData = {
    process_id: number;
    request_payload: Record<string, unknown>;
};

const BUILD_WORKER_PATHWAY_QUEUE = 'api_builder_build_worker_pathway';
const BUILD_WORKER_PATHWAY_JOB = 'api_build_protocol_build_worker_pathway_data';

@Processor(BUILD_WORKER_PATHWAY_QUEUE)
export class BuildWorkerPathwayWorker extends WorkerHost {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {
        super();
    }

    async process(job: Job<BuildWorkerPathwayJobData>): Promise<void> {
        if (job.name !== BUILD_WORKER_PATHWAY_JOB) {
            return;
        }

        const updateProcessStatusForJob = bindUpdateProcessStatus({
            dataSource: this.dataSource,
        });

        await runWithProcessStatus({
            job: job,
            task: this.runBuildWorkerPathway.bind(this),
            updateProcessStatus: updateProcessStatusForJob,
            runningStatus: PROCESS_STATUS.RUNNING,
            successStatus: PROCESS_STATUS.SUCCESS,
            failedStatus: PROCESS_STATUS.FAILED,
        });
    }

    private async runBuildWorkerPathway(
        job: Job<BuildWorkerPathwayJobData>,
    ): Promise<Record<string, unknown>> {
        const requestPayload = job.data.request_payload;

        const chainResult = await this.dataSource.transaction(async () => {
            // generated tool_details chain
            let pathway_rows = await build_one_worker_pathway({
                dataSource: this.dataSource,
                worker_id: requestPayload.worker_id,
                goal: requestPayload.goal,
                nsqf_qualification_id: requestPayload.nsqf_qualification_id,
            });
            return pathway_rows;
        });
        return {
            result: chainResult,
        };
    }
}

export { BUILD_WORKER_PATHWAY_QUEUE, BUILD_WORKER_PATHWAY_JOB };
