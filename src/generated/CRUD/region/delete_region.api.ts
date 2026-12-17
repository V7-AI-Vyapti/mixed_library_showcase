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
import { Region } from '@entities/region.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const RegionIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class RegionIdParamsDto extends createZodDto(RegionIdParamsSchema) {}

@Injectable()
export class DeleteRegionService {
    async remove(id: number) {
        const record = await Region.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('region not found');
        }
        await Region.updateByPk(id, {
            deleted_at: Date.now(),
        });
        return { deleted: true };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class DeleteRegionController {
    constructor(private readonly service: DeleteRegionService) {}

    @RequirePermission('region', 'delete')
    @buildEndpoint({
        method: API_METHOD_TYPES.DELETE,
        path: '/region/:id',
        tags: ['region'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'region deleted',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'region not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async deleteRegion(
        @Param() params: RegionIdParamsDto,
    ): Promise<ApiSuccessResponse<{ deleted: boolean }>> {
        const data = await this.service.remove(params.id);
        return apiSuccess(data, {
            message: 'region deleted',
        });
    }
}
