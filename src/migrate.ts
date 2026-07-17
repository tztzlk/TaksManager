import pool from './db.js';
import fs from 'fs';
import path from 'path';

const migrationDir = path.resolve('migration');
const files = fs.readdirSync(migrationDir)
  .filter((f) => f.endsWith('.sql'))
  .sort(); // 001_, 002_... сортируются по имени

async function runMigrations() {
  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationDir, file), 'utf8');
    console.log(`Running ${file}...`);
    await pool.query(sql);
  }
  console.log('All migrations successful');
  process.exit(0);
}

runMigrations().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});