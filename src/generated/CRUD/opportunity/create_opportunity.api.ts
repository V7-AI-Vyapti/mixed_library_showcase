import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { Opportunity } from '@entities/opportunity.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateOpportunityRequestSchema = z.object({
    location: z.string(),
    title: z.string(),
    pathway_id: z.number().int().positive(),
});

export class CreateOpportunityRequestDto extends createZodDto(
    CreateOpportunityRequestSchema,
) {}

@Injectable()
export class CreateOpportunityService {
    async create(body: CreateOpportunityRequestDto) {
        const parsed = CreateOpportunityRequestSchema.parse(body);
        return await Opportunity.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateOpportunityController {
    constructor(private readonly service: CreateOpportunityService) {}

    @RequirePermission('opportunity', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/opportunity',
        tags: ['opportunity'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'opportunity created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createOpportunity(
        @Body() body: CreateOpportunityRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'opportunity created',
        });
    }
}
