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
import { Region } from '@entities/region.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateRegionRequestSchema = z
    .object({
        region_name: z.string(),
        country: z.string(),
        notes: z.string(),
    })
    .partial();

export class UpdateRegionRequestDto extends createZodDto(
    UpdateRegionRequestSchema,
) {}

export const RegionIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class RegionIdParamsDto extends createZodDto(RegionIdParamsSchema) {}

@Injectable()
export class UpdateRegionService {
    async update(id: number, body: UpdateRegionRequestDto) {
        const record = await Region.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('region not found');
        }
        const parsed = UpdateRegionRequestSchema.parse(body);
        await Region.updateByPk(id, parsed);
        return await Region.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateRegionController {
    constructor(private readonly service: UpdateRegionService) {}

    @RequirePermission('region', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/region/:id',
        tags: ['region'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'region updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'region not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateRegion(
        @Param() params: RegionIdParamsDto,
        @Body() body: UpdateRegionRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'region updated',
        });
    }
}
