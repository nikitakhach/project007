import { create } from "zustand";
import { todosService } from "../services/todosService";

export const useTodosStore = create((set) => ({
  todos: [],
  hasLoaded: false,
  error: null,

  fetchTodos: async (userId) => {
    set({ todos: [], hasLoaded: false, error: null });
    try {
      const todos = await todosService.getAll(userId);
      set({ todos, hasLoaded: true });
    } catch (err) {
      set({ error: err.message, hasLoaded: true });
    }
  },

  addTodo: async (data, userId) => {
    set({ error: null });
    try {
      const todo = await todosService.create(data, userId);
      set((state) => ({ todos: [todo, ...state.todos] }));
      return true;
    } catch (err) {
      set({ error: err.message });
      return false;
    }
  },

  toggleTodo: async (id, userId) => {
    try {
      const updated = await todosService.toggle(id, userId);
      set((state) => ({
        todos: state.todos.map((t) => (t.id === id ? updated : t)),
      }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  removeTodo: async (id, userId) => {
    try {
      await todosService.remove(id, userId);
      set((state) => ({ todos: state.todos.filter((t) => t.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  clearDone: async (userId) => {
    try {
      const todos = await todosService.clearDone(userId);
      set({ todos });
    } catch (err) {
      set({ error: err.message });
    }
  },
}));
