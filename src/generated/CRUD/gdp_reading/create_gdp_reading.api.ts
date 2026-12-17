import { Body, Controller, Injectable } from '@nestjs/common';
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

export const CreateGdpReadingRequestSchema = z.object({
    gdp_pct_change: z.string(),
    period: z.string(),
});

export class CreateGdpReadingRequestDto extends createZodDto(
    CreateGdpReadingRequestSchema,
) {}

@Injectable()
export class CreateGdpReadingService {
    async create(body: CreateGdpReadingRequestDto) {
        const parsed = CreateGdpReadingRequestSchema.parse(body);
        return await GdpReading.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateGdpReadingController {
    constructor(private readonly service: CreateGdpReadingService) {}

    @RequirePermission('gdp_reading', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/gdp_reading',
        tags: ['gdp_reading'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'gdp_reading created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createGdpReading(
        @Body() body: CreateGdpReadingRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'gdp_reading created',
        });
    }
}
