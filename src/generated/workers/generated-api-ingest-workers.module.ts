import { Module } from '@nestjs/common';
import { GeneratedApiIngestBackgroundWorkersModule } from './generated-api-ingest-background-workers.module';

@Module({
    imports: [GeneratedApiIngestBackgroundWorkersModule],
})
export class GeneratedApiIngestWorkersModule {}
