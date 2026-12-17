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
import { Opportunity } from '@entities/opportunity.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const OpportunityIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class OpportunityIdParamsDto extends createZodDto(
    OpportunityIdParamsSchema,
) {}

@Injectable()
export class ViewOpportunityService {
    async getById(id: number) {
        const record = await Opportunity.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('opportunity not found');
        }
        return record;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ViewOpportunityController {
    constructor(private readonly service: ViewOpportunityService) {}

    @RequirePermission('opportunity', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/opportunity/:id',
        tags: ['opportunity'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'opportunity fetched',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'opportunity not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async getOpportunity(
        @Param() params: OpportunityIdParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.getById(params.id);
        return apiSuccess(data, {
            message: 'opportunity fetched',
        });
    }
}
