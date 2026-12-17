import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import {
    apiBuilderApiControllers,
    apiBuilderApiServices,
} from '@available-tools/api-builder-tools/api-builder-api';
import {
    BuildWorkerPathwayWorker,
    BUILD_WORKER_PATHWAY_QUEUE,
} from '@available-tools/api-builder-tools/api-builder-worker/build-worker-pathway.worker';

@Module({
    imports: [
        BullModule.forRoot({
            connection: {
                host: process.env.QUEUE_REDIS_HOST ?? '127.0.0.1',
                port: Number.parseInt(
                    process.env.QUEUE_REDIS_PORT ?? '6379',
                    10,
                ),
                username: process.env.QUEUE_REDIS_USERNAME || undefined,
                password: process.env.QUEUE_REDIS_PASSWORD || undefined,
                db: Number.parseInt(process.env.QUEUE_REDIS_DB ?? '0', 10),
                maxRetriesPerRequest: null,
            },
        }),
        BullModule.registerQueue({ name: BUILD_WORKER_PATHWAY_QUEUE }),
    ],
    controllers: [...apiBuilderApiControllers],
    providers: [...apiBuilderApiServices, BuildWorkerPathwayWorker],
    exports: [...apiBuilderApiServices],
})
export class ApiBuilderToolsModule {}
