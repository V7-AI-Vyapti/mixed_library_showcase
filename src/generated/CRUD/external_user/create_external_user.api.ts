import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { ExternalUser } from '@entities/external_user.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateExternalUserRequestSchema = z.object({
    website: z.string(),
    email: z.string(),
    phone: z.string(),
    full_name: z.string(),
    external_id: z.number().int(),
});

export class CreateExternalUserRequestDto extends createZodDto(
    CreateExternalUserRequestSchema,
) {}

@Injectable()
export class CreateExternalUserService {
    async create(body: CreateExternalUserRequestDto) {
        const parsed = CreateExternalUserRequestSchema.parse(body);
        return await ExternalUser.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateExternalUserController {
    constructor(private readonly service: CreateExternalUserService) {}

    @RequirePermission('external_user', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/external_user',
        tags: ['external_user'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'external_user created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createExternalUser(
        @Body() body: CreateExternalUserRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'external_user created',
        });
    }
}
