import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { Qualification } from '@entities/qualification.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateQualificationRequestSchema = z.object({
    qualification_name: z.string(),
    level: z.number().int(),
    worker_id: z.number().int().positive(),
});

export class CreateQualificationRequestDto extends createZodDto(
    CreateQualificationRequestSchema,
) {}

@Injectable()
export class CreateQualificationService {
    async create(body: CreateQualificationRequestDto) {
        const parsed = CreateQualificationRequestSchema.parse(body);
        return await Qualification.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateQualificationController {
    constructor(private readonly service: CreateQualificationService) {}

    @RequirePermission('qualification', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/qualification',
        tags: ['qualification'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'qualification created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createQualification(
        @Body() body: CreateQualificationRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'qualification created',
        });
    }
}
