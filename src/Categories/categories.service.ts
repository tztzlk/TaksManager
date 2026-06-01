import { findAll, insert } from './categories.repository.js';

export const getAllCategories = async () => {
  return await findAll();
};

export const createCategory = async (name: string) => {
  if (!name || name.trim() === '') {
    throw new Error('Name is required');
  }
  return await insert(name);
};
