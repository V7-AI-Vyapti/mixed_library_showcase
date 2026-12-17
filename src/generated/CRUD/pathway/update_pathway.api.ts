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
import { Pathway } from '@entities/pathway.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdatePathwayRequestSchema = z
    .object({
        status: z.string(),
        goal: z.string(),
        worker_id: z.number().int().positive(),
    })
    .partial();

export class UpdatePathwayRequestDto extends createZodDto(
    UpdatePathwayRequestSchema,
) {}

export const PathwayIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class PathwayIdParamsDto extends createZodDto(PathwayIdParamsSchema) {}

@Injectable()
export class UpdatePathwayService {
    async update(id: number, body: UpdatePathwayRequestDto) {
        const record = await Pathway.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('pathway not found');
        }
        const parsed = UpdatePathwayRequestSchema.parse(body);
        await Pathway.updateByPk(id, parsed);
        return await Pathway.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdatePathwayController {
    constructor(private readonly service: UpdatePathwayService) {}

    @RequirePermission('pathway', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/pathway/:id',
        tags: ['pathway'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'pathway updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'pathway not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updatePathway(
        @Param() params: PathwayIdParamsDto,
        @Body() body: UpdatePathwayRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'pathway updated',
        });
    }
}
