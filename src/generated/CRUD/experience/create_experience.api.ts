import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { Experience } from '@entities/experience.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateExperienceRequestSchema = z.object({
    title: z.string(),
    years: z.number().int(),
    worker_id: z.number().int().positive(),
});

export class CreateExperienceRequestDto extends createZodDto(
    CreateExperienceRequestSchema,
) {}

@Injectable()
export class CreateExperienceService {
    async create(body: CreateExperienceRequestDto) {
        const parsed = CreateExperienceRequestSchema.parse(body);
        return await Experience.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateExperienceController {
    constructor(private readonly service: CreateExperienceService) {}

    @RequirePermission('experience', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/experience',
        tags: ['experience'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'experience created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createExperience(
        @Body() body: CreateExperienceRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'experience created',
        });
    }
}
