const GENERATED_CATALOG_RESOURCES = [
    { resource: 'student', actions: ['create', 'delete', 'list', 'update', 'view'] },
    { resource: 'test', actions: ['test'] },
    { resource: 'tool', actions: ['run'] },
] as const;

export { GENERATED_CATALOG_RESOURCES };
