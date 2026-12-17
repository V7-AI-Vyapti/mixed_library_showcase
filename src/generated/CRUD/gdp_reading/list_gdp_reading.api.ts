import { Controller, Injectable, Query } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
    buildPaginationMeta,
} from '@vyapti/core/custom_api_response';
import { GdpReading } from '@entities/gdp_reading.entity';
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

export const ListGdpReadingQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().optional().nullable(),
    sortBy: z
        .enum(['gdp_reading_id', 'gdp_pct_change'])
        .default('gdp_reading_id'),
    sortOrder: z.preprocess(
        (value) => (typeof value === 'string' ? value.toUpperCase() : value),
        z.enum(['ASC', 'DESC']).default('DESC'),
    ),
});

export class ListGdpReadingQueryDto extends createZodDto(
    ListGdpReadingQuerySchema,
) {}

const LIST_GDP_READING_SORT_COLUMNS = {
    gdp_reading_id: 'gdp_reading_id',
    gdp_pct_change: 'gdp_pct_change',
} as const;

@Injectable()
export class ListGdpReadingService {
    async list(query: ListGdpReadingQueryDto) {
        const pagination = resolvePagination(query);
        const search = normalizeSearch(query.search);
        const where: Record<string, unknown> = {
            deleted_at: IsNull(),
        };
        if (search) {
            where.gdp_pct_change = ILike(`%${search}%`);
        }
        const order = buildAllowedOrder({
            columns: LIST_GDP_READING_SORT_COLUMNS,
            sortBy: query.sortBy,
            sortOrder: query.sortOrder,
            defaultSortBy: 'gdp_reading_id',
            defaultSortOrder: 'DESC',
        });
        const [rows, total] = await Promise.all([
            GdpReading.filter(where, {
                order,
                skip: pagination.skip,
                take: pagination.take,
            }),
            GdpReading.countOf(where),
        ]);
        return { items: rows, total, pagination };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ListGdpReadingController {
    constructor(private readonly service: ListGdpReadingService) {}

    @RequirePermission('gdp_reading', 'list')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/gdp_reading',
        tags: ['gdp_reading'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'gdp_reading list fetched',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async listGdpReading(
        @Query() query: ListGdpReadingQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const { items, total, pagination } = await this.service.list(query);
        return apiSuccess(items, {
            message: 'gdp_reading list fetched',
            meta: buildPaginationMeta(pagination.page, pagination.limit, total),
        });
    }
}
