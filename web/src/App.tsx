import { useEffect, useMemo, useState } from 'react';
import {
  type Task,
  listTasks,
  createTask,
  updateTask,
  deleteTask,
} from './api';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listTasks()
      .then(setTasks)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  const remaining = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks],
  );

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    setError(null);
    try {
      const created = await createTask(value);
      setTasks((prev) => [created, ...prev]);
      setTitle('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add task');
    }
  }

  async function handleToggle(task: Task) {
    try {
      const updated = await updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to update task');
    }
  }

  async function handleDelete(task: Task) {
    try {
      await deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to delete task');
    }
  }

  return (
    <main className="app">
      <section className="card">
        <header className="app__header">
          <h1>Task Board</h1>
          <p className="app__subtitle">
            A starter full-stack app wired for Cursor Cloud Agents.
          </p>
        </header>

        <form className="composer" onSubmit={handleAdd}>
          <input
            className="composer__input"
            aria-label="New task title"
            placeholder="What needs doing?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="composer__button" type="submit">
            Add task
          </button>
        </form>

        {error && <p className="banner banner--error">{error}</p>}

        {loading ? (
          <p className="muted">Loading tasks…</p>
        ) : tasks.length === 0 ? (
          <p className="muted">No tasks yet — add your first one above.</p>
        ) : (
          <ul className="tasks">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`task ${task.completed ? 'task--done' : ''}`}
              >
                <label className="task__label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggle(task)}
                  />
                  <span className="task__title">{task.title}</span>
                </label>
                <button
                  className="task__delete"
                  aria-label={`Delete ${task.title}`}
                  onClick={() => handleDelete(task)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="app__footer muted">
          {remaining} task{remaining === 1 ? '' : 's'} remaining
        </footer>
      </section>
    </main>
  );
}
