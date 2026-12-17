import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { Skill } from '@entities/skill.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateSkillRequestSchema = z.object({
    skill_name: z.string(),
    description: z.string(),
});

export class CreateSkillRequestDto extends createZodDto(
    CreateSkillRequestSchema,
) {}

@Injectable()
export class CreateSkillService {
    async create(body: CreateSkillRequestDto) {
        const parsed = CreateSkillRequestSchema.parse(body);
        return await Skill.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateSkillController {
    constructor(private readonly service: CreateSkillService) {}

    @RequirePermission('skill', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/skill',
        tags: ['skill'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'skill created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createSkill(
        @Body() body: CreateSkillRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'skill created',
        });
    }
}
