import { Router } from 'express';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

interface CreateTaskBody {
  title?: unknown;
}

interface UpdateTaskBody {
  title?: unknown;
  completed?: unknown;
}

/**
 * In-memory task store. This template deliberately avoids a database so the
 * environment stays dependency-free; swap this out for a real datastore when
 * you build on top of the template.
 */
export class TaskStore {
  private tasks = new Map<string, Task>();
  private seq = 0;

  list(): Task[] {
    return [...this.tasks.values()].sort((a, b) =>
      a.createdAt < b.createdAt ? 1 : -1,
    );
  }

  create(title: string): Task {
    const id = String(++this.seq);
    const task: Task = {
      id,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this.tasks.set(id, task);
    return task;
  }

  update(id: string, patch: Partial<Pick<Task, 'title' | 'completed'>>): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    const next = { ...task, ...patch };
    this.tasks.set(id, next);
    return next;
  }

  remove(id: string): boolean {
    return this.tasks.delete(id);
  }
}

export function createTasksRouter(store: TaskStore): Router {
  const router = Router();

  router.get('/', (_req, res) => {
    res.json(store.list());
  });

  router.post('/', (req, res) => {
    const { title } = req.body as CreateTaskBody;
    if (typeof title !== 'string' || title.trim().length === 0) {
      res.status(400).json({ error: 'title is required' });
      return;
    }
    res.status(201).json(store.create(title.trim()));
  });

  router.patch('/:id', (req, res) => {
    const { title, completed } = req.body as UpdateTaskBody;
    const patch: Partial<Pick<Task, 'title' | 'completed'>> = {};
    if (typeof title === 'string' && title.trim().length > 0) {
      patch.title = title.trim();
    }
    if (typeof completed === 'boolean') {
      patch.completed = completed;
    }
    const updated = store.update(req.params.id, patch);
    if (!updated) {
      res.status(404).json({ error: 'task not found' });
      return;
    }
    res.json(updated);
  });

  router.delete('/:id', (req, res) => {
    const ok = store.remove(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'task not found' });
      return;
    }
    res.status(204).end();
  });

  return router;
}
