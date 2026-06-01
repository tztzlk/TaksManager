import { Router } from 'express';
import {
  getTask,
  getTaskById,
  creatingTask,
  deleteTasks,
  updateTaskController,
} from './Task.controller';

const router = Router();

router.get('/', getTask);
router.get('/:id', getTaskById);
router.post('/', creatingTask);
router.patch('/:id', updateTaskController);
router.delete('/:id', deleteTasks);

export const TaskRouter = router;
