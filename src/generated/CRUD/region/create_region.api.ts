import { Body, Controller, Injectable } from '@nestjs/common';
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

export const CreateRegionRequestSchema = z.object({
    region_name: z.string(),
    country: z.string(),
    notes: z.string(),
});

export class CreateRegionRequestDto extends createZodDto(
    CreateRegionRequestSchema,
) {}

@Injectable()
export class CreateRegionService {
    async create(body: CreateRegionRequestDto) {
        const parsed = CreateRegionRequestSchema.parse(body);
        return await Region.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateRegionController {
    constructor(private readonly service: CreateRegionService) {}

    @RequirePermission('region', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/region',
        tags: ['region'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'region created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createRegion(
        @Body() body: CreateRegionRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'region created',
        });
    }
}
