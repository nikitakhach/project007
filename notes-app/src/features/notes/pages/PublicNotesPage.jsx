import { useEffect, useMemo } from "react";
import { useNotesStore } from "../store/notesStore";
import NoteCard from "../components/NoteCard";
import styles from "./NotesPage.module.css";

export default function PublicNotesPage() {
  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const hasLoaded = useNotesStore((state) => state.hasLoaded);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const publicNotes = useMemo(
    () => notes.filter((n) => n.visibility === "public"),
    [notes],
  );

  return (
    <section>
      <div className={styles.header}>
        <h1>Public Notes</h1>
      </div>

      {isLoading && !hasLoaded && <p className={styles.empty}>Loading...</p>}

      {hasLoaded && publicNotes.length === 0 && (
        <p className={styles.empty}>No public notes yet.</p>
      )}

      <div className={styles.grid}>
        {publicNotes.map((note) => (
          <NoteCard key={note.id} note={note} showAuthor />
        ))}
      </div>
    </section>
  );
}
