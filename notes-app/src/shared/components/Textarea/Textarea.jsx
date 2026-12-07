import { forwardRef } from "react";
import styles from "./Textarea.module.css";

const Textarea = forwardRef(function Textarea({ label, error, ...props }, ref) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <textarea
        ref={ref}
        className={`${styles.textarea} ${error ? styles.invalid : ""}`}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
});

export default Textarea;
