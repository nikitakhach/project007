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
    return getTodos().filter((t) => t.userId === userId);
  },

  async create({ text }, userId) {
    await delay();
    const todo = {
      id: crypto.randomUUID(),
      userId,
      text: text.trim(),
      done: false,
      createdAt: new Date().toISOString(),
    };
    saveTodos([todo, ...getTodos()]);
    return todo;
  },

  async toggle(id, userId) {
    const todos = getTodos();
    const todo = findOwned(todos, id, userId);
    const updated = { ...todo, done: !todo.done };
    saveTodos(todos.map((t) => (t.id === id ? updated : t)));
    return updated;
  },

  async remove(id, userId) {
    const todos = getTodos();
    findOwned(todos, id, userId);
    saveTodos(todos.filter((t) => t.id !== id));
    return id;
  },

  async clearDone(userId) {
    const todos = getTodos().filter((t) => !(t.userId === userId && t.done));
    saveTodos(todos);
    return todos.filter((t) => t.userId === userId);
  },
};
