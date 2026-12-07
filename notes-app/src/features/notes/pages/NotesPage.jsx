import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../auth/store/authStore";
import { useNotesStore } from "../store/notesStore";
import NoteCard from "../components/NoteCard";
import Button from "../../../shared/components/Button/Button";
import styles from "./NotesPage.module.css";

const FILTERS = ["all", "public", "private"];

export default function NotesPage() {
  const user = useAuthStore((state) => state.user);
  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const hasLoaded = useNotesStore((state) => state.hasLoaded);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);
  const removeNote = useNotesStore((state) => state.removeNote);

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const myNotes = useMemo(
    () => notes.filter((n) => n.userId === user.id),
    [notes, user.id],
  );

  const visibleNotes = useMemo(
    () =>
      filter === "all"
        ? myNotes
        : myNotes.filter((n) => n.visibility === filter),
    [myNotes, filter],
  );

  const handleDelete = async (id) => {
    if (window.confirm("Delete this note?")) {
      await removeNote(id, user.id);
    }
  };

  return (
    <section>
      <div className={styles.header}>
        <h1>My Notes</h1>
        <Link to="/notes/new">
          <Button type="button">+ New note</Button>
        </Link>
      </div>

      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`${styles.filterBtn} ${filter === f ? styles.active : ""}`}
            onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {isLoading && !hasLoaded && <p className={styles.empty}>Loading...</p>}

      {hasLoaded && visibleNotes.length === 0 && (
        <p className={styles.empty}>
          {myNotes.length === 0
            ? "You have no notes yet. Create your first one!"
            : "No notes in this filter."}
        </p>
      )}

      <div className={styles.grid}>
        {visibleNotes.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  );
}
