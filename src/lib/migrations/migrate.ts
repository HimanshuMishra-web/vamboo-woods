import dbConnect from '../mongodb';
import mongoose from 'mongoose';

export interface Migration {
  name: string;
  up: () => Promise<void>;
  down: () => Promise<void>;
}

const MigrationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  executedAt: { type: Date, default: Date.now },
});

const MigrationModel = mongoose.models.Migration || mongoose.model('Migration', MigrationSchema);

export async function runMigrations(migrations: Migration[]) {
  try {
    await dbConnect();
    
    // Get executed migrations
    const executedMigrations = await MigrationModel.find({}).lean();
    const executedNames = new Set(executedMigrations.map((m) => (m as unknown as { name: string }).name));
    
    // Run pending migrations
    for (const migration of migrations) {
      if (!executedNames.has(migration.name)) {
        console.log(`Running migration: ${migration.name}`);
        await migration.up();
        await MigrationModel.create({ name: migration.name });
        console.log(`✓ Completed: ${migration.name}`);
      } else {
        console.log(`⏭ Skipped (already executed): ${migration.name}`);
      }
    }
    
    console.log('All migrations completed successfully');
  } catch (error) {
    console.error('Migration error:', error);
    throw error;
  }
}

export async function rollbackMigration(migrationName: string, migrations: Migration[]) {
  try {
    await dbConnect();
    
    const migration = migrations.find(m => m.name === migrationName);
    if (!migration) {
      throw new Error(`Migration ${migrationName} not found`);
    }
    
    const executed = await MigrationModel.findOne({ name: migrationName });
    if (!executed) {
      throw new Error(`Migration ${migrationName} has not been executed`);
    }
    
    console.log(`Rolling back migration: ${migrationName}`);
    await migration.down();
    await MigrationModel.deleteOne({ name: migrationName });
    console.log(`✓ Rolled back: ${migrationName}`);
  } catch (error) {
    console.error('Rollback error:', error);
    throw error;
  }
}

export async function listMigrations(migrations: Migration[]) {
  try {
    await dbConnect();
    
    const executedMigrations = await MigrationModel.find({}).lean();
    const executedNames = new Set(executedMigrations.map((m) => (m as unknown as { name: string }).name));
    
    console.log('\nMigration Status:');
    console.log('==================');
    
    migrations.forEach(migration => {
      const status = executedNames.has(migration.name) ? '✓ Executed' : '○ Pending';
      console.log(`${status} - ${migration.name}`);
    });
    
    console.log('==================\n');
  } catch (error) {
    console.error('Error listing migrations:', error);
    throw error;
  }
}

