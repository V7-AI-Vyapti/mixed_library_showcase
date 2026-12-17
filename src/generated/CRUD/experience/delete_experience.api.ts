import {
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

export const ExperienceIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class ExperienceIdParamsDto extends createZodDto(
    ExperienceIdParamsSchema,
) {}

@Injectable()
export class DeleteExperienceService {
    async remove(id: number) {
        const record = await Experience.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('experience not found');
        }
        await Experience.updateByPk(id, {
            deleted_at: Date.now(),
        });
        return { deleted: true };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class DeleteExperienceController {
    constructor(private readonly service: DeleteExperienceService) {}

    @RequirePermission('experience', 'delete')
    @buildEndpoint({
        method: API_METHOD_TYPES.DELETE,
        path: '/experience/:id',
        tags: ['experience'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'experience deleted',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'experience not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async deleteExperience(
        @Param() params: ExperienceIdParamsDto,
    ): Promise<ApiSuccessResponse<{ deleted: boolean }>> {
        const data = await this.service.remove(params.id);
        return apiSuccess(data, {
            message: 'experience deleted',
        });
    }
}
