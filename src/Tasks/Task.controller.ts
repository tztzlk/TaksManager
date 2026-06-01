import { Request, Response } from 'express';
import {
  getAllTasks,
  createTask,
  patchTask,
  deleteTask,
  TaskById,
} from './Task.service';
import { CreateTaskSchema } from './task.dto';

export const getTask = async (req: Request, res: Response) => {
  try {
    const { status, category_id, page, limit } = req.query;

    const tasks = await getAllTasks(status, category_id, page, limit);
    res.status(200).json(tasks);
  } catch (err: any) {
    res.status(500).json({ message: `Server Error ${err}` });
  }
};
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tasksbyid = await TaskById(Number(id));
    if (tasksbyid == null) {
      res.status(404).json({ message: 'Not Found' });
      return;
    }
    res.status(200).json(tasksbyid);
  } catch (err: any) {
    res.status(500).json({ message: `Server Error ${err}` });
  }
};

export const creatingTask = async (req: Request, res: Response) => {
  try {
    const result = CreateTaskSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({ message: result.error.issues });
      return;
    }

    const { title, description, category_id, due_date } = result.data;
    const task = await createTask(title, description, category_id, due_date);
    res.status(201).json(task);
  } catch (err: any) {
    res.status(500).json({ message: `Server Error ${err}` });
  }
};

export const updateTaskController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const update = await patchTask(Number(id), data);
    res.status(200).json(update);
  } catch (err: any) {
    res.status(500).json({ message: `Server Error ${err}` });
  }
};
export const deleteTasks = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleting = await deleteTask(Number(id));
    res.status(200).json(deleting);
  } catch (err: any) {
    res.status(500).json({ message: `Server Error ${err}` });
  }
};
