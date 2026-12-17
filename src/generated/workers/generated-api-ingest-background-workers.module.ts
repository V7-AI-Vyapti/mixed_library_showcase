import { Module } from '@nestjs/common';
import { ApiIngestToolsModule } from '@available-tools/api-ingest-tools/api-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * API-ingest BullMQ processors (codegen):
 * - IngestExternalUsersWorker → available-tools/api-ingest-tools/api-ingest-worker/ingest-external-users-3.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, ApiIngestToolsModule],
    providers: [],
    exports: [ApiIngestToolsModule],
})
export class GeneratedApiIngestBackgroundWorkersModule {}
