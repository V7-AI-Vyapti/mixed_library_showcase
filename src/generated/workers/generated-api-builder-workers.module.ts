import { Module } from '@nestjs/common';
import { GeneratedApiBuilderBackgroundWorkersModule } from './generated-api-builder-background-workers.module';

@Module({
    imports: [GeneratedApiBuilderBackgroundWorkersModule],
})
export class GeneratedApiBuilderWorkersModule {}
