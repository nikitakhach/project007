import { create } from "zustand";
import { journalService } from "../services/journalService";

export const useJournalStore = create((set) => ({
  entries: [],
  isLoading: false,
  hasLoaded: false,
  error: null,

  fetchEntries: async (userId) => {
    set({ entries: [], hasLoaded: false, error: null });
    try {
      const entries = await journalService.getAll(userId);
      set({ entries, hasLoaded: true });
    } catch (err) {
      set({ error: err.message, hasLoaded: true });
    }
  },

  addEntry: async (data, userId) => {
    set({ isLoading: true, error: null });
    try {
      const entry = await journalService.create(data, userId);
      set((state) => ({
        entries: [entry, ...state.entries],
        isLoading: false,
      }));
      return true;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  editEntry: async (id, data, userId) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await journalService.update(id, data, userId);
      set((state) => ({
        entries: state.entries.map((e) => (e.id === id ? updated : e)),
        isLoading: false,
      }));
      return true;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  removeEntry: async (id, userId) => {
    try {
      await journalService.remove(id, userId);
      set((state) => ({ entries: state.entries.filter((e) => e.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },
}));
