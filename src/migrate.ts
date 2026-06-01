import pool from './db.js';
import fs from 'fs';
import path from 'path';

const sql = fs.readFileSync(path.resolve('migration/001_init.sql'), 'utf8');

pool.query(sql)
  .then(() => {
    console.log('Migration successful');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Migration failed:', err);
    process.exit(1);
  });