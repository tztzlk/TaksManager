import pool from '../db.js';

export const findAllTasks = async (
  status: any,
  category_id: any,
  page: any,
  limit: any,
) => {
  const pageNum = Number(page) || 1;
  const limitNum = Number(limit) || 20;
  const conditions = [];
  const params = [];
  if (status) {
    conditions.push(`status = $${params.length + 1}`);
    params.push(status);
  }
  if (category_id) {
    conditions.push(`category_id = $${params.length + 1}`);
    params.push(Number(category_id));
  }
  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const alltask = await pool.query(
    `SELECT * FROM tasks ${where} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
    [...params, limitNum, (pageNum - 1) * limitNum],
  );
  return alltask.rows;
};
export const creatingTask = async (
  title: any,
  description: string,
  category_id: any,
  due_date: any,
) => {
  const create = await pool.query(
    'INSERT INTO tasks (title, description, category_id, due_date) VALUES ($1, $2, $3, $4) RETURNING *',
    [title, description, category_id, due_date],
  );
  return create.rows[0];
};

export const updateOne = async (id: any, data: any) => {
  const keys = Object.keys(data);
  const set = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');
  const values = [...Object.values(data), id];
  const result = await pool.query(
    `UPDATE tasks SET ${set} WHERE id = $${keys.length + 1} RETURNING *`,
    values,
  );
  return result.rows[0];
};

export const deleteOne = async (id: any) => {
  return (await pool.query('DELETE FROM tasks WHERE id = $1', [id])).rows[0];
};
export const findOneById = async (id: number) => {
  return (await pool.query('SELECT * FROM tasks WHERE id = $1', [id])).rows[0];
};
