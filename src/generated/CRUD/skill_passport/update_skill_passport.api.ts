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
import { SkillPassport } from '@entities/skill_passport.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateSkillPassportRequestSchema = z
    .object({
        source: z.string(),
        trade: z.string(),
        qualification_summary: z.string(),
        skill_summary: z.string(),
        experience_years: z.number().int(),
        worker_id: z.number().int().positive(),
    })
    .partial();

export class UpdateSkillPassportRequestDto extends createZodDto(
    UpdateSkillPassportRequestSchema,
) {}

export const SkillPassportIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class SkillPassportIdParamsDto extends createZodDto(
    SkillPassportIdParamsSchema,
) {}

@Injectable()
export class UpdateSkillPassportService {
    async update(id: number, body: UpdateSkillPassportRequestDto) {
        const record = await SkillPassport.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('skill_passport not found');
        }
        const parsed = UpdateSkillPassportRequestSchema.parse(body);
        await SkillPassport.updateByPk(id, parsed);
        return await SkillPassport.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateSkillPassportController {
    constructor(private readonly service: UpdateSkillPassportService) {}

    @RequirePermission('skill_passport', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/skill_passport/:id',
        tags: ['skill_passport'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'skill_passport updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'skill_passport not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateSkillPassport(
        @Param() params: SkillPassportIdParamsDto,
        @Body() body: UpdateSkillPassportRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'skill_passport updated',
        });
    }
}
