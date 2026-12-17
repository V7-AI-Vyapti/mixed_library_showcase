import { BuildRegionKeyController } from '@available-tools/api-builder-tools/api-builder-api/regions/build_region_key.api';
import { BuildWorkerPathwayController } from '@available-tools/api-builder-tools/api-builder-api/careers/build_worker_pathway.api';
import { NormalizeMarketIndexController } from '@available-tools/api-builder-tools/api-builder-api/market/normalize_market_index.api';
import { BuildRegionKeyService } from '@available-tools/api-builder-tools/api-builder-api/regions/build_region_key.api';
import { BuildWorkerPathwayService } from '@available-tools/api-builder-tools/api-builder-api/careers/build_worker_pathway.api';
import { NormalizeMarketIndexService } from '@available-tools/api-builder-tools/api-builder-api/market/normalize_market_index.api';

export const apiBuilderApiControllers = [
    BuildRegionKeyController,
    BuildWorkerPathwayController,
    NormalizeMarketIndexController,
];

export const apiBuilderApiServices = [
    BuildRegionKeyService,
    BuildWorkerPathwayService,
    NormalizeMarketIndexService,
];
