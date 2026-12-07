import { Link } from "react-router-dom";
import Button from "../../../shared/components/Button/Button";
import styles from "./NoteCard.module.css";

export default function NoteCard({
  note,
  sectionName,
  showAuthor = false,
  onDelete,
}) {
  const date = new Date(note.createdAt).toLocaleDateString();

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3 className={styles.title}>{note.title}</h3>
        <span
          className={`${styles.badge} ${
            note.visibility === "public" ? styles.public : styles.private
          }`}>
          {note.visibility}
        </span>
      </div>

      {sectionName && <span className={styles.section}>{sectionName}</span>}

      <p className={styles.content}>{note.content}</p>

      <div className={styles.meta}>
        {showAuthor && <span>by {note.authorName}</span>}
        <span>{date}</span>
      </div>

      {onDelete && (
        <div className={styles.actions}>
          <Link to={`/notes/${note.id}/edit`}>
            <Button variant="ghost" type="button">
              Edit
            </Button>
          </Link>
          <Button
            variant="ghost"
            type="button"
            onClick={() => onDelete(note.id)}>
            Delete
          </Button>
        </div>
      )}
    </article>
  );
}
