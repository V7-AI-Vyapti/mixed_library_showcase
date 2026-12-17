import { Module } from '@nestjs/common';
import { ApiIngestToolsModule } from '@available-tools/api-ingest-tools/api-ingest-tools.module';

@Module({
    imports: [ApiIngestToolsModule],
})
export class GeneratedApiIngestApiModule {}
