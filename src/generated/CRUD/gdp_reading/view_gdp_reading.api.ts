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
import { GdpReading } from '@entities/gdp_reading.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const GdpReadingIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class GdpReadingIdParamsDto extends createZodDto(
    GdpReadingIdParamsSchema,
) {}

@Injectable()
export class ViewGdpReadingService {
    async getById(id: number) {
        const record = await GdpReading.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('gdp_reading not found');
        }
        return record;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ViewGdpReadingController {
    constructor(private readonly service: ViewGdpReadingService) {}

    @RequirePermission('gdp_reading', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/gdp_reading/:id',
        tags: ['gdp_reading'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'gdp_reading fetched',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'gdp_reading not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async getGdpReading(
        @Param() params: GdpReadingIdParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.getById(params.id);
        return apiSuccess(data, {
            message: 'gdp_reading fetched',
        });
    }
}
