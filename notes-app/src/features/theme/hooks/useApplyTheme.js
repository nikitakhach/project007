import { useLayoutEffect } from "react";
import { useThemeStore } from "../store/themeStore";
import { resolveTheme } from "../themes";

export default function useApplyTheme() {
  const themeId = useThemeStore((state) => state.themeId);
  const customColor = useThemeStore((state) => state.customColor);
  const customTextColor = useThemeStore((state) => state.customTextColor);

  useLayoutEffect(() => {
    const { vars, scheme } = resolveTheme(
      themeId,
      customColor,
      customTextColor,
    );
    const root = document.documentElement;

    Object.entries(vars).forEach(([name, value]) => {
      root.style.setProperty(name, value);
    });
    root.style.colorScheme = scheme;
  }, [themeId, customColor, customTextColor]);
}
