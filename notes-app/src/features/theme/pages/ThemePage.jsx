import { useThemeStore } from "../store/themeStore";
import { THEMES } from "../themes";
import Button from "../../../shared/components/Button/Button";
import styles from "./ThemePage.module.css";

export default function ThemePage() {
  const themeId = useThemeStore((state) => state.themeId);
  const customColor = useThemeStore((state) => state.customColor);
  const setTheme = useThemeStore((state) => state.setTheme);
  const setCustomColor = useThemeStore((state) => state.setCustomColor);
  const resetTheme = useThemeStore((state) => state.resetTheme);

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

      <Button type="button" variant="ghost" onClick={resetTheme}>
        Reset to default
      </Button>
    </section>
  );
}
