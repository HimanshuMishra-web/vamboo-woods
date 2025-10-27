import { runMigrations, rollbackMigration, listMigrations, type Migration } from './migrate';
import { migration_001_initial_schema } from './001_initial_schema';

// Register all migrations here in order
export const migrations: Migration[] = [
  migration_001_initial_schema,
];

export async function migrate() {
  await runMigrations(migrations);
}

export async function rollback(name: string) {
  await rollbackMigration(name, migrations);
}

export async function list() {
  await listMigrations(migrations);
}

