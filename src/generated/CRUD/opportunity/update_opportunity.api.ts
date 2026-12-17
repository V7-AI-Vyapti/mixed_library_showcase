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
import { Opportunity } from '@entities/opportunity.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateOpportunityRequestSchema = z
    .object({
        location: z.string(),
        title: z.string(),
        pathway_id: z.number().int().positive(),
    })
    .partial();

export class UpdateOpportunityRequestDto extends createZodDto(
    UpdateOpportunityRequestSchema,
) {}

export const OpportunityIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class OpportunityIdParamsDto extends createZodDto(
    OpportunityIdParamsSchema,
) {}

@Injectable()
export class UpdateOpportunityService {
    async update(id: number, body: UpdateOpportunityRequestDto) {
        const record = await Opportunity.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('opportunity not found');
        }
        const parsed = UpdateOpportunityRequestSchema.parse(body);
        await Opportunity.updateByPk(id, parsed);
        return await Opportunity.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateOpportunityController {
    constructor(private readonly service: UpdateOpportunityService) {}

    @RequirePermission('opportunity', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/opportunity/:id',
        tags: ['opportunity'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'opportunity updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'opportunity not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateOpportunity(
        @Param() params: OpportunityIdParamsDto,
        @Body() body: UpdateOpportunityRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'opportunity updated',
        });
    }
}
