import express, { type Express } from 'express';
import cors from 'cors';
import { TaskStore, createTasksRouter } from './tasks.js';

export function createApp(store: TaskStore = new TaskStore()): Express {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  app.use('/api/tasks', createTasksRouter(store));

  return app;
}
