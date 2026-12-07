import { forwardRef } from "react";
import styles from "./Input.module.css";

const Input = forwardRef(function Input({ label, error, ...props }, ref) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        ref={ref}
        className={`${styles.input} ${error ? styles.invalid : ""}`}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
});

export default Input;
