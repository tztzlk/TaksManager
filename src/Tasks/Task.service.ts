import {
  findAllTasks,
  creatingTask,
  updateOne,
  deleteOne,
  findOneById,
} from './Task.repository';

export const getAllTasks = async (
  status: any,
  category_id: any,
  page: any,
  limit: any,
) => {
  return await findAllTasks(status, category_id, page, limit);
};

export const createTask = async (
  title: any,
  description: any,
  category_id: any,
  due_date: any,
) => {
  return await creatingTask(title, description, category_id, due_date);
};

export const patchTask = async (id: any, data: any) => {
  return await updateOne(id, data);
};

export const deleteTask = async (id: any) => {
  return await deleteOne(id);
};
export const TaskById = async (id: any) => {
  return await findOneById(id);
};
