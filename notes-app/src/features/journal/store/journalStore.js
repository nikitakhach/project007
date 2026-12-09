import { create } from "zustand";
import { journalService } from "../services/journalService";

export const useJournalStore = create((set) => ({
  entries: [],
  trash: [],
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

  fetchTrash: async (userId) => {
    set({ trash: [] });
    try {
      const trash = await journalService.getTrashed(userId);
      set({ trash });
    } catch (err) {
      set({ error: err.message });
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

  // moves to trash
  removeEntry: async (id, userId) => {
    try {
      await journalService.remove(id, userId);
      set((state) => ({ entries: state.entries.filter((e) => e.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  restoreEntry: async (id, userId) => {
    try {
      await journalService.restore(id, userId);
      set((state) => ({ trash: state.trash.filter((e) => e.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  deleteEntryForever: async (id, userId) => {
    try {
      await journalService.removePermanently(id, userId);
      set((state) => ({ trash: state.trash.filter((e) => e.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },
}));
