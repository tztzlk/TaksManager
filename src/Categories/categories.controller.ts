import { Request, Response } from 'express';
import { getAllCategories, createCategory } from './categories.service.js';

export const getAll = async (req: Request, res: Response) => {
  try {
    const categories = await getAllCategories();
    res.status(200).json(categories);
  } catch (e: any) {
    res.status(500).json({ message: `Internal server error: ${e}` });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name || name.trim() === '') {
      res.status(400).json({ message: 'Name is required' });
      return;
    }
    const category = await createCategory(name);

    res.status(201).json(category);
  } catch (err: any) {
    if (err.code === 'P2002') {
      res.status(409).json({ message: 'Category already exists' });
    } else {
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};
