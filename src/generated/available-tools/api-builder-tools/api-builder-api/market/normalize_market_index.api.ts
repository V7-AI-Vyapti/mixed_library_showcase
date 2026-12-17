import { Body, Controller, Injectable, Query } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { normalize_fhfa_hpi_csv } from '@vyapti/investment-function-registry';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const NormalizeMarketIndexQuerySchema = z.object({});

export class NormalizeMarketIndexQueryDto extends createZodDto(
    NormalizeMarketIndexQuerySchema,
) {}

export const NormalizeMarketIndexBodySchema = z.object({
    text: z.string(),
    place_name: z.string(),
    filter_year: z.string(),
});

export class NormalizeMarketIndexBodyDto extends createZodDto(
    NormalizeMarketIndexBodySchema,
) {}

type RunNormalizeMarketIndexServiceArgs = {
    query: NormalizeMarketIndexQueryDto;
    body: NormalizeMarketIndexBodyDto;
};

@Injectable()
export class NormalizeMarketIndexService {
    async execute(args: RunNormalizeMarketIndexServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
            ...args.body,
        };

        // generated tool_details chain
        let normalized_csv = normalize_fhfa_hpi_csv({
            text: requestPayload.text,
            place_name: requestPayload.place_name,
            filter_year: requestPayload.filter_year,
        });
        return normalized_csv;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class NormalizeMarketIndexController {
    constructor(private readonly service: NormalizeMarketIndexService) {}

    @RequirePermission('normalize_market_index', 'normalize_market_index')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/market-index/normalize',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'Market index normalized',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runNormalizeMarketIndex(
        @Query() query: NormalizeMarketIndexQueryDto,
        @Body() body: NormalizeMarketIndexBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'Market index normalized',
        });
    }
}
