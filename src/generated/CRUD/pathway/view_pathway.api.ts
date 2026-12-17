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
import { Pathway } from '@entities/pathway.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const PathwayIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class PathwayIdParamsDto extends createZodDto(PathwayIdParamsSchema) {}

@Injectable()
export class ViewPathwayService {
    async getById(id: number) {
        const record = await Pathway.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('pathway not found');
        }
        return record;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ViewPathwayController {
    constructor(private readonly service: ViewPathwayService) {}

    @RequirePermission('pathway', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/pathway/:id',
        tags: ['pathway'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'pathway fetched',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'pathway not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async getPathway(
        @Param() params: PathwayIdParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.getById(params.id);
        return apiSuccess(data, {
            message: 'pathway fetched',
        });
    }
}
