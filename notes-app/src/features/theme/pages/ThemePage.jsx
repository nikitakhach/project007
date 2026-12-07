import { useThemeStore } from "../store/themeStore";
import { THEMES, resolveTheme, getContrastRatio } from "../themes";
import Button from "../../../shared/components/Button/Button";
import styles from "./ThemePage.module.css";

const MIN_CONTRAST = 4.5;

export default function ThemePage() {
  const themeId = useThemeStore((state) => state.themeId);
  const customColor = useThemeStore((state) => state.customColor);
  const customTextColor = useThemeStore((state) => state.customTextColor);
  const setTheme = useThemeStore((state) => state.setTheme);
  const setCustomColor = useThemeStore((state) => state.setCustomColor);
  const setCustomTextColor = useThemeStore((state) => state.setCustomTextColor);
  const resetTextColor = useThemeStore((state) => state.resetTextColor);
  const resetTheme = useThemeStore((state) => state.resetTheme);

  const baseVars = resolveTheme(themeId, customColor, null).vars;
  const effectiveBg = baseVars["--bg"];
  const effectiveText = customTextColor || baseVars["--text"];
  const contrast = getContrastRatio(effectiveBg, effectiveText);
  const hasLowContrast = contrast < MIN_CONTRAST;

  return (
    <section className={styles.page}>
      <h1>Theme</h1>
      <p className={styles.subtitle}>Choose how your notes space looks.</p>

      <div className={styles.grid}>
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={`${styles.card} ${themeId === theme.id ? styles.selected : ""}`}
            onClick={() => setTheme(theme.id)}>
            <div
              className={styles.preview}
              style={{ background: theme.vars["--bg"] }}>
              <span style={{ background: theme.vars["--surface"] }} />
              <span style={{ background: theme.vars["--primary"] }} />
            </div>
            <span className={styles.name}>{theme.name}</span>
          </button>
        ))}
      </div>

      <div className={styles.custom}>
        <label htmlFor="custom-color">Or pick your own background color</label>
        <div className={styles.customRow}>
          <input
            id="custom-color"
            type="color"
            value={customColor}
            onChange={(e) => setCustomColor(e.target.value)}
          />
          <span className={styles.hex}>{customColor}</span>
          {themeId === "custom" && <span className={styles.badge}>Active</span>}
        </div>
      </div>

      <div className={styles.custom}>
        <label htmlFor="custom-text-color">Or pick your own text color</label>
        <div className={styles.customRow}>
          <input
            id="custom-text-color"
            type="color"
            value={effectiveText}
            onChange={(e) => setCustomTextColor(e.target.value)}
          />
          <span className={styles.hex}>{effectiveText}</span>
          {customTextColor && <span className={styles.badge}>Active</span>}
          {customTextColor && (
            <button
              type="button"
              className={styles.linkBtn}
              onClick={resetTextColor}>
              Use theme default
            </button>
          )}
        </div>

        {hasLowContrast && (
          <p className={styles.warning}>
            This text color is hard to read on the current background. Try a
            lighter or darker shade.
          </p>
        )}
      </div>

      <Button type="button" variant="ghost" onClick={resetTheme}>
        Reset to default
      </Button>
    </section>
  );
}
