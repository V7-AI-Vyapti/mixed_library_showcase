import {
    Body,
    Controller,
    Injectable,
    NotFoundException,
    Param,
} from '@nestjs/common';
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

export const UpdateSkillRequestSchema = z
    .object({
        skill_name: z.string(),
        description: z.string(),
    })
    .partial();

export class UpdateSkillRequestDto extends createZodDto(
    UpdateSkillRequestSchema,
) {}

export const SkillIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class SkillIdParamsDto extends createZodDto(SkillIdParamsSchema) {}

@Injectable()
export class UpdateSkillService {
    async update(id: number, body: UpdateSkillRequestDto) {
        const record = await Skill.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('skill not found');
        }
        const parsed = UpdateSkillRequestSchema.parse(body);
        await Skill.updateByPk(id, parsed);
        return await Skill.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateSkillController {
    constructor(private readonly service: UpdateSkillService) {}

    @RequirePermission('skill', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/skill/:id',
        tags: ['skill'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'skill updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'skill not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateSkill(
        @Param() params: SkillIdParamsDto,
        @Body() body: UpdateSkillRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'skill updated',
        });
    }
}
