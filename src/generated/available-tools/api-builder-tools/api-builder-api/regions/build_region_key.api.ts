import { Body, Controller, Injectable, Query } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { build_region_id } from '@vyapti/function-registry';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const BuildRegionKeyQuerySchema = z.object({});

export class BuildRegionKeyQueryDto extends createZodDto(
    BuildRegionKeyQuerySchema,
) {}

export const BuildRegionKeyBodySchema = z.object({
    country: z.string(),
    region: z.string(),
});

export class BuildRegionKeyBodyDto extends createZodDto(
    BuildRegionKeyBodySchema,
) {}

type RunBuildRegionKeyServiceArgs = {
    query: BuildRegionKeyQueryDto;
    body: BuildRegionKeyBodyDto;
};

@Injectable()
export class BuildRegionKeyService {
    async execute(args: RunBuildRegionKeyServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
            ...args.body,
        };

        // generated tool_details chain
        let region_key = build_region_id({
            country: requestPayload.country,
            region: requestPayload.region,
        });
        return region_key;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class BuildRegionKeyController {
    constructor(private readonly service: BuildRegionKeyService) {}

    @RequirePermission('build_region_key', 'build_region_key')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/regions/key',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'Region key built',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runBuildRegionKey(
        @Query() query: BuildRegionKeyQueryDto,
        @Body() body: BuildRegionKeyBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'Region key built',
        });
    }
}
