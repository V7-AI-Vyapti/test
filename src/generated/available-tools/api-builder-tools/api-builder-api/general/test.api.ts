import { Body, Controller, Injectable, Query } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { build_skill_passport } from '@vyapti/function-registry';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const TestQuerySchema = z.object({
    test: z.string(),
});

export class TestQueryDto extends createZodDto(TestQuerySchema) {}

export const TestBodySchema = z.object({
    test: z.string(),
});

export class TestBodyDto extends createZodDto(TestBodySchema) {}

type RunTestServiceArgs = {
    query: TestQueryDto;
    body?: TestBodyDto;
};

@Injectable()
export class TestService {
    async execute(args: RunTestServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
            ...(args.body ?? {}),
        };

        // generated tool_details chain
        let records = build_skill_passport({
            records: requestPayload.test,
            skills: requestPayload.test,
            experiences: requestPayload.test,
            qualifications: requestPayload.test,
        });
        return records;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class TestController {
    constructor(private readonly service: TestService) {}

    @RequirePermission('test', 'test')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/test/test',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'test',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runTest(
        @Query() query: TestQueryDto,
        @Body() body: TestBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'test',
        });
    }
}
