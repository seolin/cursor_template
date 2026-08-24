import { createApp } from './app.js';
import { TaskStore } from './tasks.js';

const PORT = Number(process.env.PORT ?? 3001);

const store = new TaskStore();
// Seed a couple of tasks so the UI has content on first run.
store.create('Read the README');
store.create('Build something great');

const app = createApp(store);

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
