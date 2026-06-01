import pool from '../db.js';
export const findAll = async () => {
  const result = await pool.query('SELECT * FROM categories');
  return result.rows;
};
export const insert = async (name: string) => {
  const insertBD = await pool.query(
    'INSERT INTO categories (name) VALUES ($1) RETURNING *',
    [name],
  );
  return insertBD.rows[0];
};
