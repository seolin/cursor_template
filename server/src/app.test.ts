import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from './app.js';
import { TaskStore } from './tasks.js';

describe('tasks API', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp(new TaskStore());
  });

  it('reports health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('starts with an empty task list', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('creates, updates and deletes a task', async () => {
    const created = await request(app).post('/api/tasks').send({ title: 'Write tests' });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ title: 'Write tests', completed: false });

    const id = created.body.id as string;

    const listed = await request(app).get('/api/tasks');
    expect(listed.body).toHaveLength(1);

    const updated = await request(app).patch(`/api/tasks/${id}`).send({ completed: true });
    expect(updated.status).toBe(200);
    expect(updated.body.completed).toBe(true);

    const removed = await request(app).delete(`/api/tasks/${id}`);
    expect(removed.status).toBe(204);

    const afterDelete = await request(app).get('/api/tasks');
    expect(afterDelete.body).toEqual([]);
  });

  it('rejects a task without a title', async () => {
    const res = await request(app).post('/api/tasks').send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  it('returns 404 for an unknown task', async () => {
    const res = await request(app).patch('/api/tasks/does-not-exist').send({ completed: true });
    expect(res.status).toBe(404);
  });
});
