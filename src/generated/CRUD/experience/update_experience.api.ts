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
import { Experience } from '@entities/experience.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateExperienceRequestSchema = z
    .object({
        title: z.string(),
        years: z.number().int(),
        worker_id: z.number().int().positive(),
    })
    .partial();

export class UpdateExperienceRequestDto extends createZodDto(
    UpdateExperienceRequestSchema,
) {}

export const ExperienceIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class ExperienceIdParamsDto extends createZodDto(
    ExperienceIdParamsSchema,
) {}

@Injectable()
export class UpdateExperienceService {
    async update(id: number, body: UpdateExperienceRequestDto) {
        const record = await Experience.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('experience not found');
        }
        const parsed = UpdateExperienceRequestSchema.parse(body);
        await Experience.updateByPk(id, parsed);
        return await Experience.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateExperienceController {
    constructor(private readonly service: UpdateExperienceService) {}

    @RequirePermission('experience', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/experience/:id',
        tags: ['experience'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'experience updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'experience not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateExperience(
        @Param() params: ExperienceIdParamsDto,
        @Body() body: UpdateExperienceRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'experience updated',
        });
    }
}
