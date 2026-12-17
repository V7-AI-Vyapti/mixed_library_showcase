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
import { ExternalUser } from '@entities/external_user.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const ExternalUserIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class ExternalUserIdParamsDto extends createZodDto(
    ExternalUserIdParamsSchema,
) {}

@Injectable()
export class ViewExternalUserService {
    async getById(id: number) {
        const record = await ExternalUser.getByPk(id);
        if (!record || record['deleted_at'] != null) {
            throw new NotFoundException('external_user not found');
        }
        return record;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ViewExternalUserController {
    constructor(private readonly service: ViewExternalUserService) {}

    @RequirePermission('external_user', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/external_user/:id',
        tags: ['external_user'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'external_user fetched',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'external_user not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async getExternalUser(
        @Param() params: ExternalUserIdParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.getById(params.id);
        return apiSuccess(data, {
            message: 'external_user fetched',
        });
    }
}
