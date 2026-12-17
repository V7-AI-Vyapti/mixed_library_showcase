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
import { Qualification } from '@entities/qualification.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateQualificationRequestSchema = z
    .object({
        qualification_name: z.string(),
        level: z.number().int(),
        worker_id: z.number().int().positive(),
    })
    .partial();

export class UpdateQualificationRequestDto extends createZodDto(
    UpdateQualificationRequestSchema,
) {}

export const QualificationIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class QualificationIdParamsDto extends createZodDto(
    QualificationIdParamsSchema,
) {}

@Injectable()
export class UpdateQualificationService {
    async update(id: number, body: UpdateQualificationRequestDto) {
        const record = await Qualification.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('qualification not found');
        }
        const parsed = UpdateQualificationRequestSchema.parse(body);
        await Qualification.updateByPk(id, parsed);
        return await Qualification.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateQualificationController {
    constructor(private readonly service: UpdateQualificationService) {}

    @RequirePermission('qualification', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/qualification/:id',
        tags: ['qualification'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'qualification updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'qualification not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateQualification(
        @Param() params: QualificationIdParamsDto,
        @Body() body: UpdateQualificationRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'qualification updated',
        });
    }
}
