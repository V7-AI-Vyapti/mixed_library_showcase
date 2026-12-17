import { Body, Controller, Inject } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { InjectQueue } from '@nestjs/bullmq';
import type { Queue } from 'bullmq';
import { DataSource } from 'typeorm';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import {
    createProcessEntity,
    generateEntityIngestProcessName,
    PROCESS_STATUS,
} from '@vyapti/core/entity-ingest-tool-utils';
import {
    BUILD_WORKER_PASSPORTS_QUEUE,
    BUILD_WORKER_PASSPORTS_JOB,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-worker-passports-2.worker';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const TriggerBuildWorkerPassportsRequestSchema = z.object({
    limit: z.coerce.number().int().min(1).optional(),
});

export class TriggerBuildWorkerPassportsRequestDto extends createZodDto(
    TriggerBuildWorkerPassportsRequestSchema,
) {}

type TriggerBuildWorkerPassportsResponseDto = {
    source_entity_name: 'worker';
    process_id: number;
    job_id: string;
    status: 'INITIATED';
};

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class TriggerBuildWorkerPassportsController {
    constructor(
        @InjectQueue(BUILD_WORKER_PASSPORTS_QUEUE)
        private readonly dataIngestionQueue: Queue,
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {}

    @RequirePermission('build_worker_passports', 'run')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/entities/transform/build-worker-passports',
        tags: ['Entity Ingest'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]:
                'Read worker rows, build skill passports with the Vridhi library, then stamp a source field with the default library. initiated',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async triggerBuildWorkerPassports(
        @Body() body: TriggerBuildWorkerPassportsRequestDto,
    ): Promise<ApiSuccessResponse<TriggerBuildWorkerPassportsResponseDto>> {
        const limit = body.limit;
        const processName = generateEntityIngestProcessName({
            processNamePrefix: 'build_worker_passports',
            sourceEntityName: 'worker',
        });
        const currentTimestamp = new Date().toISOString();
        const processMetadata = {
            source_entity_name: 'worker',
            target_entity_name: 'skill_passport',
            triggered_at: currentTimestamp,
            limit: limit ?? null,
        };
        const processId = await createProcessEntity({
            dataSource: this.dataSource,
            process_name: processName,
            process_status_name: PROCESS_STATUS.QUEUED,
            tool_type_name: 'entity_ingest_protocol',
            tool_name: 'build_worker_passports',
            process_metadata: processMetadata,
            description:
                'Read worker rows, build skill passports with the Vridhi library, then stamp a source field with the default library.',
        });
        const job = await this.dataIngestionQueue.add(
            BUILD_WORKER_PASSPORTS_JOB,
            {
                process_id: processId,
                source_entity_name: 'worker',
                limit: limit,
            },
        );
        return apiSuccess({
            source_entity_name: 'worker',
            process_id: processId,
            job_id: String(job.id),
            status: 'INITIATED',
        });
    }
}
