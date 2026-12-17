import { Body, Controller, Inject, Injectable, Query } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { DataSource } from 'typeorm';
import { InjectQueue } from '@nestjs/bullmq';
import type { Queue } from 'bullmq';
import {
    createProcessEntity,
    PROCESS_STATUS,
} from '@vyapti/core/file-ingest-tool-utils';
import {
    BUILD_WORKER_PATHWAY_QUEUE,
    BUILD_WORKER_PATHWAY_JOB,
} from '@available-tools/api-builder-tools/api-builder-worker/build-worker-pathway.worker';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const BuildWorkerPathwayQuerySchema = z.object({});

export class BuildWorkerPathwayQueryDto extends createZodDto(
    BuildWorkerPathwayQuerySchema,
) {}

export const BuildWorkerPathwayBodySchema = z.object({
    worker_id: z.number(),
    goal: z.string(),
    nsqf_qualification_id: z.number().optional(),
});

export class BuildWorkerPathwayBodyDto extends createZodDto(
    BuildWorkerPathwayBodySchema,
) {}

type RunBuildWorkerPathwayEnqueueResponse = {
    process_id: number;
    job_id: string;
    status: 'queued';
};

type RunBuildWorkerPathwayServiceArgs = {
    query: BuildWorkerPathwayQueryDto;
    body: BuildWorkerPathwayBodyDto;
};

@Injectable()
export class BuildWorkerPathwayService {
    constructor(
        @InjectQueue(BUILD_WORKER_PATHWAY_QUEUE)
        private readonly queue: Queue,
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {}

    async enqueue(
        args: RunBuildWorkerPathwayServiceArgs,
    ): Promise<RunBuildWorkerPathwayEnqueueResponse> {
        const requestPayload = {
            ...args.query,
            ...args.body,
        };

        const processName = 'build_worker_pathway_' + String(Date.now());
        const processId = await createProcessEntity({
            dataSource: this.dataSource,
            process_name: processName,
            process_status_name: PROCESS_STATUS.QUEUED,
            tool_type_name: 'api_build_protocol',
            tool_name: 'build_worker_pathway',
            process_metadata: { request_payload: requestPayload },
            description: 'build_worker_pathway API',
        });
        const job = await this.queue.add(BUILD_WORKER_PATHWAY_JOB, {
            process_id: processId,
            request_payload: requestPayload,
        });
        return {
            process_id: processId,
            job_id: String(job.id),
            status: 'queued',
        };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class BuildWorkerPathwayController {
    constructor(private readonly service: BuildWorkerPathwayService) {}

    @RequirePermission('build_worker_pathway', 'build_worker_pathway')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/worker-pathways',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'build_worker_pathway queued',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runBuildWorkerPathway(
        @Query() query: BuildWorkerPathwayQueryDto,
        @Body() body: BuildWorkerPathwayBodyDto,
    ): Promise<ApiSuccessResponse<RunBuildWorkerPathwayEnqueueResponse>> {
        const data = await this.service.enqueue({ query, body });
        return apiSuccess(data, {
            message: 'build_worker_pathway queued',
        });
    }
}
