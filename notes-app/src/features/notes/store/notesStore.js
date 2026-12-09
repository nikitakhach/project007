import { create } from "zustand";
import { notesService } from "../services/notesService";

export const useNotesStore = create((set) => ({
  notes: [],
  trash: [],
  isLoading: false,
  hasLoaded: false,
  error: null,

  fetchNotes: async () => {
    set({ isLoading: true, error: null });
    try {
      const notes = await notesService.getAll();
      set({ notes, isLoading: false, hasLoaded: true });
    } catch (err) {
      set({ error: err.message, isLoading: false, hasLoaded: true });
    }
  },

  fetchTrash: async (userId) => {
    set({ trash: [] });
    try {
      const trash = await notesService.getTrashed(userId);
      set({ trash });
    } catch (err) {
      set({ error: err.message });
    }
  },

  addNote: async (data, user) => {
    set({ isLoading: true, error: null });
    try {
      const note = await notesService.create(data, user);
      set((state) => ({ notes: [note, ...state.notes], isLoading: false }));
      return true;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  editNote: async (id, data, userId) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await notesService.update(id, data, userId);
      set((state) => ({
        notes: state.notes.map((n) => (n.id === id ? updated : n)),
        isLoading: false,
      }));
      return true;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  // moves to trash
  removeNote: async (id, userId) => {
    try {
      await notesService.remove(id, userId);
      set((state) => ({ notes: state.notes.filter((n) => n.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  restoreNote: async (id, userId) => {
    try {
      await notesService.restore(id, userId);
      set((state) => ({ trash: state.trash.filter((n) => n.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  deleteNoteForever: async (id, userId) => {
    try {
      await notesService.removePermanently(id, userId);
      set((state) => ({ trash: state.trash.filter((n) => n.id !== id) }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  clearSectionFromNotes: async (sectionId, userId) => {
    try {
      const notes = await notesService.clearSection(sectionId, userId);
      set({ notes });
    } catch (err) {
      set({ error: err.message });
    }
  },

  clearError: () => set({ error: null }),
}));
