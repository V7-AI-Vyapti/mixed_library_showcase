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
import { Counsellor } from '@entities/counsellor.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateCounsellorRequestSchema = z
    .object({
        phone: z.string(),
        full_name: z.string(),
    })
    .partial();

export class UpdateCounsellorRequestDto extends createZodDto(
    UpdateCounsellorRequestSchema,
) {}

export const CounsellorIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class CounsellorIdParamsDto extends createZodDto(
    CounsellorIdParamsSchema,
) {}

@Injectable()
export class UpdateCounsellorService {
    async update(id: number, body: UpdateCounsellorRequestDto) {
        const record = await Counsellor.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('counsellor not found');
        }
        const parsed = UpdateCounsellorRequestSchema.parse(body);
        await Counsellor.updateByPk(id, parsed);
        return await Counsellor.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateCounsellorController {
    constructor(private readonly service: UpdateCounsellorService) {}

    @RequirePermission('counsellor', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/counsellor/:id',
        tags: ['counsellor'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'counsellor updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'counsellor not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateCounsellor(
        @Param() params: CounsellorIdParamsDto,
        @Body() body: UpdateCounsellorRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'counsellor updated',
        });
    }
}
