import { Router } from 'express';
import { getAll, create } from './categories.controller.js';

const router = Router();

router.get('/', getAll);
router.post('/', create);

export const categoryRouter = router;
