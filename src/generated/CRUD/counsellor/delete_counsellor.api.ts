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
import { Counsellor } from '@entities/counsellor.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CounsellorIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class CounsellorIdParamsDto extends createZodDto(
    CounsellorIdParamsSchema,
) {}

@Injectable()
export class DeleteCounsellorService {
    async remove(id: number) {
        const record = await Counsellor.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('counsellor not found');
        }
        await Counsellor.updateByPk(id, {
            deleted_at: Date.now(),
        });
        return { deleted: true };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class DeleteCounsellorController {
    constructor(private readonly service: DeleteCounsellorService) {}

    @RequirePermission('counsellor', 'delete')
    @buildEndpoint({
        method: API_METHOD_TYPES.DELETE,
        path: '/counsellor/:id',
        tags: ['counsellor'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'counsellor deleted',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'counsellor not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async deleteCounsellor(
        @Param() params: CounsellorIdParamsDto,
    ): Promise<ApiSuccessResponse<{ deleted: boolean }>> {
        const data = await this.service.remove(params.id);
        return apiSuccess(data, {
            message: 'counsellor deleted',
        });
    }
}
