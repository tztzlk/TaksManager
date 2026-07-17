import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { categoryRouter } from './src/Categories/categoties.routes.js';
import { TaskRouter } from './src/Tasks/Task.routes.js';
import { authRouter } from './src/Auth/auth.routes.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());

app.use('/categories', categoryRouter);
app.use('/tasks', TaskRouter);
app.use('/auth', authRouter);
app.use(cookieParser());

app.all('*', (req, res) => {
  res.status(404).json({
    message: 'Not Found',
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Server running on port 3000');
});

export default app;
