const GENERATED_CATALOG_RESOURCES = [
    { resource: 'assessment', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'build_region_key', actions: ['build_region_key'] },
    { resource: 'build_worker_passports', actions: ['run'] },
    { resource: 'build_worker_pathway', actions: ['build_worker_pathway'] },
    { resource: 'counsellor', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'experience', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'external_user', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'gdp_reading', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'ingest_external_users', actions: ['run'] },
    { resource: 'ingest_gdp_file', actions: ['run'] },
    { resource: 'normalize_market_index', actions: ['normalize_market_index'] },
    { resource: 'opportunity', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'pathway', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'qualification', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'region', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'skill', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'skill_passport', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'worker', actions: ['create', 'delete', 'list', 'update', 'view'] },
] as const;

export { GENERATED_CATALOG_RESOURCES };
