export const THEMES = [
  {
    id: "purple",
    name: "Dark Purple",
    scheme: "dark",
    vars: {
      "--bg": "#140f24",
      "--surface": "#1e1633",
      "--surface-2": "#2a1f47",
      "--primary": "#8b5cf6",
      "--primary-hover": "#7c3aed",
      "--text": "#ede9fe",
      "--text-muted": "#a78bfa",
      "--border": "#3b2d63",
    },
  },
  {
    id: "midnight",
    name: "Midnight Blue",
    scheme: "dark",
    vars: {
      "--bg": "#0b1220",
      "--surface": "#121c30",
      "--surface-2": "#1b2a47",
      "--primary": "#3b82f6",
      "--primary-hover": "#2563eb",
      "--text": "#e2e8f0",
      "--text-muted": "#93c5fd",
      "--border": "#25365a",
    },
  },
  {
    id: "forest",
    name: "Forest",
    scheme: "dark",
    vars: {
      "--bg": "#0f1a14",
      "--surface": "#16261d",
      "--surface-2": "#1f3629",
      "--primary": "#22c55e",
      "--primary-hover": "#16a34a",
      "--text": "#e7f5ec",
      "--text-muted": "#86efac",
      "--border": "#2b4a38",
    },
  },
  {
    id: "rose",
    name: "Rose",
    scheme: "dark",
    vars: {
      "--bg": "#1f0f17",
      "--surface": "#2c1520",
      "--surface-2": "#3d1d2d",
      "--primary": "#ec4899",
      "--primary-hover": "#db2777",
      "--text": "#fce7f3",
      "--text-muted": "#f9a8d4",
      "--border": "#5a2a42",
    },
  },
  {
    id: "light",
    name: "Light",
    scheme: "light",
    vars: {
      "--bg": "#f5f3ff",
      "--surface": "#ffffff",
      "--surface-2": "#ede9fe",
      "--primary": "#7c3aed",
      "--primary-hover": "#6d28d9",
      "--text": "#1e1b4b",
      "--text-muted": "#6b5ca5",
      "--border": "#ddd6fe",
    },
  },
];

export const DEFAULT_THEME_ID = "purple";
export const DEFAULT_CUSTOM_COLOR = "#2b1b4d";

const getBrightness = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

const getLuminance = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};

export const getContrastRatio = (hexA, hexB) => {
  const a = getLuminance(hexA);
  const b = getLuminance(hexB);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
};

const buildCustomTheme = (hex) => {
  const isDark = getBrightness(hex) < 0.5;
  const mixWith = isDark ? "white" : "black";

  return {
    scheme: isDark ? "dark" : "light",
    vars: {
      "--bg": hex,
      "--surface": `color-mix(in srgb, ${hex} 88%, ${mixWith} 12%)`,
      "--surface-2": `color-mix(in srgb, ${hex} 78%, ${mixWith} 22%)`,
      "--primary": "#8b5cf6",
      "--primary-hover": "#7c3aed",
      "--text": isDark ? "#f5f3ff" : "#1e1b4b",
      "--text-muted": isDark ? "#c4b5fd" : "#5b4b8a",
      "--border": `color-mix(in srgb, ${hex} 70%, ${mixWith} 30%)`,
    },
  };
};

export const resolveTheme = (themeId, customColor, customTextColor = null) => {
  const base =
    themeId === "custom"
      ? buildCustomTheme(customColor)
      : THEMES.find((t) => t.id === themeId) || THEMES[0];

  if (!customTextColor) return base;

  const bg = base.vars["--bg"];

  return {
    ...base,
    vars: {
      ...base.vars,
      "--text": customTextColor,
      "--text-muted": `color-mix(in srgb, ${customTextColor} 70%, ${bg} 30%)`,
    },
  };
};