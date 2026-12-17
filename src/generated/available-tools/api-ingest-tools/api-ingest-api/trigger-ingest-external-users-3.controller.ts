import { Body, Controller, Inject, Injectable } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { DataSource } from 'typeorm';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { InjectQueue } from '@nestjs/bullmq';
import type { Queue } from 'bullmq';
import {
    createProcessEntity,
    PROCESS_STATUS,
} from '@vyapti/core/file-ingest-tool-utils';
import {
    INGEST_EXTERNAL_USERS_3_QUEUE,
    INGEST_EXTERNAL_USERS_3_JOB,
} from '@available-tools/api-ingest-tools/api-ingest-worker/ingest-external-users-3.worker';

export const TriggerIngestExternalUsersRequestSchema = z.record(
    z.string(),
    z.unknown(),
);

export class TriggerIngestExternalUsersRequestDto extends createZodDto(
    TriggerIngestExternalUsersRequestSchema,
) {}

type TriggerIngestExternalUsersResponse = {
    process_id: number;
    job_id: string;
    status: 'queued';
};

@Injectable()
export class TriggerIngestExternalUsersService {
    constructor(
        @InjectQueue(INGEST_EXTERNAL_USERS_3_QUEUE)
        private readonly queue: Queue,
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {}

    async enqueue(
        body: TriggerIngestExternalUsersRequestDto,
    ): Promise<TriggerIngestExternalUsersResponse> {
        const requestPayload = body;
        const processName = 'ingest_external_users_' + String(Date.now());
        const processId = await createProcessEntity({
            dataSource: this.dataSource,
            process_name: processName,
            process_status_name: PROCESS_STATUS.QUEUED,
            tool_type_name: 'api_ingest_protocol',
            tool_name: 'ingest_external_users',
            process_metadata: {
                request_payload: requestPayload,
                target_entity_name: 'external_user',
            },
            description: 'ingest_external_users API ingest',
        });
        const job = await this.queue.add(INGEST_EXTERNAL_USERS_3_JOB, {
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
export class TriggerIngestExternalUsersController {
    constructor(private readonly service: TriggerIngestExternalUsersService) {}

    @RequirePermission('ingest_external_users', 'run')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/ingest/api/ingest-external-users',
        tags: ['Api Ingest'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'ingest_external_users queued',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async triggerIngestExternalUsers(
        @Body() body: TriggerIngestExternalUsersRequestDto,
    ): Promise<ApiSuccessResponse<TriggerIngestExternalUsersResponse>> {
        const data = await this.service.enqueue(body);
        return apiSuccess(data, {
            message: 'ingest_external_users queued',
        });
    }
}
