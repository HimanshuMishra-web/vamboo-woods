# Database Migrations

This project uses a custom migration system for MongoDB/Mongoose to manage database schema changes.

## Overview

Migrations are tracked in a `migrations` collection in your MongoDB database. Each migration includes an `up` function (to apply changes) and a `down` function (to rollback changes).

## Available Commands

### Run Migrations
```bash
npm run migrate:up
```
Runs all pending migrations in order.

### Rollback a Migration
```bash
npm run migrate:down <migration-name>
```
Example:
```bash
npm run migrate:down 001_initial_schema
```

### List Migration Status
```bash
npm run migrate:list
```
Shows which migrations have been executed and which are pending.

## Creating a New Migration

1. Create a new file in `src/lib/migrations/` with the pattern `XXX_description.ts`:
```typescript
import dbConnect from '../../lib/mongodb';
import Product from '../../models/Product';

export const migration_XXX_description = {
  name: 'XXX_description',
  
  async up() {
    await dbConnect();
    
    // Your migration logic here
    // Example: Add a new field to existing products
    await Product.updateMany(
      {},
      { $set: { newField: 'defaultValue' } }
    );
    
    console.log('Migration XXX completed');
  },
  
  async down() {
    await dbConnect();
    
    // Rollback logic here
    await Product.updateMany(
      {},
      { $unset: { newField: '' } }
    );
    
    console.log('Rollback XXX completed');
  }
};
```

2. Register the migration in `src/lib/migrations/index.ts`:
```typescript
import { migration_XXX_description } from './XXX_description';

export const migrations: Migration[] = [
  migration_001_initial_schema,
  migration_XXX_description, // Add here
];
```

## API Endpoints

You can also run migrations via API endpoints (useful for deployment):

### Run Migrations
```bash
curl -X POST http://localhost:3000/api/migrate \
  -H "Content-Type: application/json" \
  -d '{"action": "up"}'
```

### Rollback Migration
```bash
curl -X POST http://localhost:3000/api/migrate \
  -H "Content-Type: application/json" \
  -d '{"action": "down", "migrationName": "001_initial_schema"}'
```

### List Migrations
```bash
curl http://localhost:3000/api/migrate
```

## Migration Best Practices

1. **Always provide rollback**: Make sure your `down` function can reverse the changes
2. **Test migrations**: Test both `up` and `down` in development before deploying
3. **Use transactions when possible**: For complex migrations, consider using MongoDB transactions
4. **Never modify executed migrations**: Once a migration has been run in production, don't change it
5. **Keep migrations small**: Break large changes into multiple migrations
6. **Document changes**: Add comments explaining what each migration does

## Common Migration Patterns

### Adding a Field
```typescript
async up() {
  await Product.updateMany(
    {},
    { $set: { newField: defaultValue } }
  );
}

async down() {
  await Product.updateMany(
    {},
    { $unset: { newField: '' } }
  );
}
```

### Renaming a Field
```typescript
async up() {
  await Product.updateMany(
    {},
    { $rename: { oldField: 'newField' } }
  );
}

async down() {
  await Product.updateMany(
    {},
    { $rename: { newField: 'oldField' } }
  );
}
```

### Creating Indexes
```typescript
async up() {
  await Product.collection.createIndex({ newField: 1 });
}

async down() {
  await Product.collection.dropIndex('newField_1');
}
```

## Troubleshooting

### Migration Fails
- Check the error message in the console
- Verify your database connection
- Ensure you have the necessary permissions
- Check if a previous migration partially completed

### Rollback Issues
- Some operations cannot be fully rolled back (e.g., data deletion)
- Always backup your database before running migrations in production
- Test rollbacks in a development environment first

