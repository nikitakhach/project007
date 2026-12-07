import { create } from "zustand";
import { sectionsService } from "../services/sectionsService";

export const useSectionsStore = create((set) => ({
  sections: [],
  isLoading: false,
  hasLoaded: false,
  error: null,

  fetchSections: async (userId) => {
    set({ sections: [], isLoading: true, hasLoaded: false, error: null });
    try {
      const sections = await sectionsService.getAll(userId);
      set({ sections, isLoading: false, hasLoaded: true });
    } catch (err) {
      set({ error: err.message, isLoading: false, hasLoaded: true });
    }
  },

  addSection: async (data, userId) => {
    set({ error: null });
    try {
      const section = await sectionsService.create(data, userId);
      set((state) => ({ sections: [...state.sections, section] }));
      return true;
    } catch (err) {
      set({ error: err.message });
      return false;
    }
  },

  editSection: async (id, data, userId) => {
    set({ error: null });
    try {
      const updated = await sectionsService.update(id, data, userId);
      set((state) => ({
        sections: state.sections.map((s) => (s.id === id ? updated : s)),
      }));
      return true;
    } catch (err) {
      set({ error: err.message });
      return false;
    }
  },

  removeSection: async (id, userId) => {
    set({ error: null });
    try {
      await sectionsService.remove(id, userId);
      set((state) => ({ sections: state.sections.filter((s) => s.id !== id) }));
      return true;
    } catch (err) {
      set({ error: err.message });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));
