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
export class DeletePathwayService {
    async remove(id: number) {
        const record = await Pathway.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('pathway not found');
        }
        await Pathway.updateByPk(id, {
            deleted_at: Date.now(),
        });
        return { deleted: true };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class DeletePathwayController {
    constructor(private readonly service: DeletePathwayService) {}

    @RequirePermission('pathway', 'delete')
    @buildEndpoint({
        method: API_METHOD_TYPES.DELETE,
        path: '/pathway/:id',
        tags: ['pathway'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'pathway deleted',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'pathway not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async deletePathway(
        @Param() params: PathwayIdParamsDto,
    ): Promise<ApiSuccessResponse<{ deleted: boolean }>> {
        const data = await this.service.remove(params.id);
        return apiSuccess(data, {
            message: 'pathway deleted',
        });
    }
}
