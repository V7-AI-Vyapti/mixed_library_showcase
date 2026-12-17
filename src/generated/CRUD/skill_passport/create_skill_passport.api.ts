import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { SkillPassport } from '@entities/skill_passport.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateSkillPassportRequestSchema = z.object({
    source: z.string(),
    trade: z.string(),
    qualification_summary: z.string(),
    skill_summary: z.string(),
    experience_years: z.number().int(),
    worker_id: z.number().int().positive(),
});

export class CreateSkillPassportRequestDto extends createZodDto(
    CreateSkillPassportRequestSchema,
) {}

@Injectable()
export class CreateSkillPassportService {
    async create(body: CreateSkillPassportRequestDto) {
        const parsed = CreateSkillPassportRequestSchema.parse(body);
        return await SkillPassport.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateSkillPassportController {
    constructor(private readonly service: CreateSkillPassportService) {}

    @RequirePermission('skill_passport', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/skill_passport',
        tags: ['skill_passport'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'skill_passport created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createSkillPassport(
        @Body() body: CreateSkillPassportRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'skill_passport created',
        });
    }
}
