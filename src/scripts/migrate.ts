#!/usr/bin/env ts-node

import { migrate, rollback, list } from '../lib/migrations';

const command = process.argv[2];
const migrationName = process.argv[3];

async function main() {
  try {
    switch (command) {
      case 'up':
      case 'migrate':
        await migrate();
        break;
      case 'down':
      case 'rollback':
        if (!migrationName) {
          console.error('Error: Migration name required for rollback');
          console.log('Usage: npm run migrate:down <migration-name>');
          process.exit(1);
        }
        await rollback(migrationName);
        break;
      case 'list':
      case 'status':
        await list();
        break;
      default:
        console.log('Usage:');
        console.log('  npm run migrate:up     - Run pending migrations');
        console.log('  npm run migrate:down   - Rollback a migration');
        console.log('  npm run migrate:list   - List migration status');
        process.exit(1);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

main();

