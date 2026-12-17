import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { Counsellor } from '@entities/counsellor.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateCounsellorRequestSchema = z.object({
    phone: z.string(),
    full_name: z.string(),
});

export class CreateCounsellorRequestDto extends createZodDto(
    CreateCounsellorRequestSchema,
) {}

@Injectable()
export class CreateCounsellorService {
    async create(body: CreateCounsellorRequestDto) {
        const parsed = CreateCounsellorRequestSchema.parse(body);
        return await Counsellor.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateCounsellorController {
    constructor(private readonly service: CreateCounsellorService) {}

    @RequirePermission('counsellor', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/counsellor',
        tags: ['counsellor'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'counsellor created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createCounsellor(
        @Body() body: CreateCounsellorRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'counsellor created',
        });
    }
}
