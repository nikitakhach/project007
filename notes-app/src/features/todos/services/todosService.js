const TODOS_KEY = "mynotes_todos";

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

const getTodos = () => JSON.parse(localStorage.getItem(TODOS_KEY) || "[]");
const saveTodos = (todos) =>
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));

const findOwned = (todos, id, userId) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) throw new Error("Task not found");
  if (todo.userId !== userId) throw new Error("This task is not yours");
  return todo;
};

export const todosService = {
  async getAll(userId) {
    await delay();
    return getTodos().filter((t) => t.userId === userId && !t.deletedAt);
  },

  async getTrashed(userId) {
    await delay(100);
    return getTodos()
      .filter((t) => t.userId === userId && t.deletedAt)
      .sort((a, b) => new Date(b.deletedAt) - new Date(a.deletedAt));
  },

  async create({ text }, userId) {
    await delay();
    const todo = {
      id: crypto.randomUUID(),
      userId,
      text: text.trim(),
      done: false,
      deletedAt: null,
      createdAt: new Date().toISOString(),
    };
    saveTodos([todo, ...getTodos()]);
    return todo;
  },

  async update(id, { text }, userId) {
    await delay(100);
    const todos = getTodos();
    const todo = findOwned(todos, id, userId);
    const updated = { ...todo, text: text.trim() };
    saveTodos(todos.map((t) => (t.id === id ? updated : t)));
    return updated;
  },

  async toggle(id, userId) {
    const todos = getTodos();
    const todo = findOwned(todos, id, userId);
    const updated = { ...todo, done: !todo.done };
    saveTodos(todos.map((t) => (t.id === id ? updated : t)));
    return updated;
  },

  // Soft delete: moves the task to trash
  async remove(id, userId) {
    const todos = getTodos();
    const todo = findOwned(todos, id, userId);
    const trashed = { ...todo, deletedAt: new Date().toISOString() };
    saveTodos(todos.map((t) => (t.id === id ? trashed : t)));
    return id;
  },

  // Moves all completed tasks to trash
  async clearDone(userId) {
    const now = new Date().toISOString();
    const todos = getTodos().map((t) =>
      t.userId === userId && t.done && !t.deletedAt
        ? { ...t, deletedAt: now }
        : t,
    );
    saveTodos(todos);
    return todos.filter((t) => t.userId === userId && !t.deletedAt);
  },

  async restore(id, userId) {
    const todos = getTodos();
    const todo = findOwned(todos, id, userId);
    saveTodos(
      todos.map((t) => (t.id === id ? { ...todo, deletedAt: null } : t)),
    );
    return id;
  },

  async removePermanently(id, userId) {
    const todos = getTodos();
    findOwned(todos, id, userId);
    saveTodos(todos.filter((t) => t.id !== id));
    return id;
  },
};
