import { Controller, Injectable, Query } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
    buildPaginationMeta,
} from '@vyapti/core/custom_api_response';
import { ExternalUser } from '@entities/external_user.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { ILike, IsNull } from 'typeorm';
import {
    buildAllowedOrder,
    normalizeSearch,
    resolvePagination,
} from '@vulcan/shared/utils/list-query';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const ListExternalUserQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().optional().nullable(),
    sortBy: z
        .enum(['external_user_id', 'full_name'])
        .default('external_user_id'),
    sortOrder: z.preprocess(
        (value) => (typeof value === 'string' ? value.toUpperCase() : value),
        z.enum(['ASC', 'DESC']).default('DESC'),
    ),
});

export class ListExternalUserQueryDto extends createZodDto(
    ListExternalUserQuerySchema,
) {}

const LIST_EXTERNAL_USER_SORT_COLUMNS = {
    external_user_id: 'external_user_id',
    full_name: 'full_name',
} as const;

@Injectable()
export class ListExternalUserService {
    async list(query: ListExternalUserQueryDto) {
        const pagination = resolvePagination(query);
        const search = normalizeSearch(query.search);
        const where: Record<string, unknown> = {
            deleted_at: IsNull(),
        };
        if (search) {
            where.full_name = ILike(`%${search}%`);
        }
        const order = buildAllowedOrder({
            columns: LIST_EXTERNAL_USER_SORT_COLUMNS,
            sortBy: query.sortBy,
            sortOrder: query.sortOrder,
            defaultSortBy: 'external_user_id',
            defaultSortOrder: 'DESC',
        });
        const [rows, total] = await Promise.all([
            ExternalUser.filter(where, {
                order,
                skip: pagination.skip,
                take: pagination.take,
            }),
            ExternalUser.countOf(where),
        ]);
        return { items: rows, total, pagination };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ListExternalUserController {
    constructor(private readonly service: ListExternalUserService) {}

    @RequirePermission('external_user', 'list')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/external_user',
        tags: ['external_user'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'external_user list fetched',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async listExternalUser(
        @Query() query: ListExternalUserQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const { items, total, pagination } = await this.service.list(query);
        return apiSuccess(items, {
            message: 'external_user list fetched',
            meta: buildPaginationMeta(pagination.page, pagination.limit, total),
        });
    }
}
