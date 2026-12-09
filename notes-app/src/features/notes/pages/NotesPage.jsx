import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../auth/store/authStore";
import { useSectionsStore } from "../../sections/store/sectionsStore";
import { useNotesStore } from "../store/notesStore";
import NoteCard from "../components/NoteCard";
import Button from "../../../shared/components/Button/Button";
import styles from "./NotesPage.module.css";

const FILTERS = ["all", "public", "private"];

export default function NotesPage() {
  const user = useAuthStore((state) => state.user);

  const sections = useSectionsStore((state) => state.sections);
  const fetchSections = useSectionsStore((state) => state.fetchSections);

  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const hasLoaded = useNotesStore((state) => state.hasLoaded);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);
  const removeNote = useNotesStore((state) => state.removeNote);

  const [filter, setFilter] = useState("all");
  const [sectionFilter, setSectionFilter] = useState("all");

  useEffect(() => {
    fetchNotes();
    fetchSections(user.id);
  }, [user.id, fetchNotes, fetchSections]);

  const sectionNames = useMemo(() => {
    const map = {};
    sections.forEach((s) => {
      map[s.id] = s.name;
    });
    return map;
  }, [sections]);

  const myNotes = useMemo(
    () => notes.filter((n) => n.userId === user.id),
    [notes, user.id],
  );

  const visibleNotes = useMemo(
    () =>
      myNotes.filter((n) => {
        const matchesVisibility = filter === "all" || n.visibility === filter;
        const matchesSection =
          sectionFilter === "all" ||
          (sectionFilter === "none"
            ? !n.sectionId
            : n.sectionId === sectionFilter);
        return matchesVisibility && matchesSection;
      }),
    [myNotes, filter, sectionFilter],
  );

  const handleDelete = async (id) => {
    if (window.confirm("Move this note to trash?")) {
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

        <select
          className={styles.sectionSelect}
          value={sectionFilter}
          onChange={(e) => setSectionFilter(e.target.value)}>
          <option value="all">All sections</option>
          <option value="none">No section</option>
          {sections.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {isLoading && !hasLoaded && <p className={styles.empty}>Loading...</p>}

      {hasLoaded && visibleNotes.length === 0 && (
        <p className={styles.empty}>
          {myNotes.length === 0
            ? "You have no notes yet. Create your first one!"
            : "No notes match these filters."}
        </p>
      )}

      <div className={styles.grid}>
        {visibleNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            sectionName={sectionNames[note.sectionId]}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}
