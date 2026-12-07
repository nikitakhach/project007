import Button from "../../../shared/components/Button/Button";
import { MOODS } from "../schemas/journalSchema";
import styles from "./JournalEntry.module.css";

export default function JournalEntry({ entry, onEdit, onDelete }) {
  const mood = MOODS.find((m) => m.value === entry.mood);
  const date = new Date(entry.createdAt).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <article className={styles.entry}>
      <div className={styles.top}>
        <span className={styles.mood} title={mood?.label}>
          {mood?.emoji}
        </span>
        <span className={styles.date}>{date}</span>
      </div>

      <p className={styles.content}>{entry.content}</p>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={() => onEdit(entry)}>
          Edit
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => onDelete(entry.id)}>
          Delete
        </Button>
      </div>
    </article>
  );
}
