import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import type { Task } from './api';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('App', () => {
  let tasks: Task[];

  beforeEach(() => {
    tasks = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      const method = init?.method ?? 'GET';

      if (url.endsWith('/api/tasks') && method === 'GET') {
        return jsonResponse(tasks);
      }
      if (url.endsWith('/api/tasks') && method === 'POST') {
        const { title } = JSON.parse(String(init?.body)) as { title: string };
        const task: Task = {
          id: String(tasks.length + 1),
          title,
          completed: false,
          createdAt: new Date().toISOString(),
        };
        tasks = [task, ...tasks];
        return jsonResponse(task, 201);
      }
      throw new Error(`Unhandled request: ${method} ${url}`);
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the heading', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /task board/i })).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument(),
    );
  });

  it('adds a task through the composer', async () => {
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() =>
      expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument(),
    );

    await user.type(screen.getByLabelText(/new task title/i), 'Ship it');
    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(await screen.findByText('Ship it')).toBeInTheDocument();
    expect(screen.getByText(/1 task remaining/i)).toBeInTheDocument();
  });
});
