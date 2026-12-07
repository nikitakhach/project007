import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_THEME_ID, DEFAULT_CUSTOM_COLOR } from "../themes";

export const useThemeStore = create(
  persist(
    (set) => ({
      themeId: DEFAULT_THEME_ID,
      customColor: DEFAULT_CUSTOM_COLOR,
      customTextColor: null,

      setTheme: (themeId) => set({ themeId }),
      setCustomColor: (customColor) => set({ themeId: "custom", customColor }),
      setCustomTextColor: (customTextColor) => set({ customTextColor }),
      resetTextColor: () => set({ customTextColor: null }),
      resetTheme: () =>
        set({
          themeId: DEFAULT_THEME_ID,
          customColor: DEFAULT_CUSTOM_COLOR,
          customTextColor: null,
        }),
    }),
    { name: "theme-storage" },
  ),
);
