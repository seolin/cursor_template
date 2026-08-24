export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

const BASE = '/api/tasks';

async function parse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Request failed with ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function listTasks(): Promise<Task[]> {
  return parse<Task[]>(await fetch(BASE));
}

export async function createTask(title: string): Promise<Task> {
  return parse<Task>(
    await fetch(BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }),
  );
}

export async function updateTask(
  id: string,
  patch: Partial<Pick<Task, 'title' | 'completed'>>,
): Promise<Task> {
  return parse<Task>(
    await fetch(`${BASE}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }),
  );
}

export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Failed to delete task (${res.status})`);
}
