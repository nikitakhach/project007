import { useEffect, useState } from "react";
import { useAuthStore } from "../../auth/store/authStore";
import { useJournalStore } from "../store/journalStore";
import JournalForm from "../components/JournalForm";
import JournalEntry from "../components/JournalEntry";
import styles from "./JournalPage.module.css";

export default function JournalPage() {
  const user = useAuthStore((state) => state.user);

  const entries = useJournalStore((state) => state.entries);
  const isLoading = useJournalStore((state) => state.isLoading);
  const hasLoaded = useJournalStore((state) => state.hasLoaded);
  const error = useJournalStore((state) => state.error);
  const fetchEntries = useJournalStore((state) => state.fetchEntries);
  const addEntry = useJournalStore((state) => state.addEntry);
  const editEntry = useJournalStore((state) => state.editEntry);
  const removeEntry = useJournalStore((state) => state.removeEntry);

  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchEntries(user.id);
  }, [user.id, fetchEntries]);

  const handleCreate = (data) => addEntry(data, user.id);

  const handleUpdate = async (data) => {
    const success = await editEntry(editing.id, data, user.id);
    if (success) setEditing(null);
    return success;
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this journal entry?")) {
      await removeEntry(id, user.id);
    }
  };

  return (
    <section className={styles.page}>
      <h1>Journal</h1>
      <p className={styles.subtitle}>
        A private place for your thoughts. Only you can see this.
      </p>

      {editing ? (
        <JournalForm
          key={editing.id}
          defaultValues={{ mood: editing.mood, content: editing.content }}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(null)}
          isLoading={isLoading}
          submitLabel="Save changes"
        />
      ) : (
        <JournalForm
          onSubmit={handleCreate}
          isLoading={isLoading}
          submitLabel="Add entry"
        />
      )}

      {error && <div className={styles.serverError}>{error}</div>}

      {hasLoaded && entries.length === 0 && (
        <p className={styles.empty}>
          No entries yet. Write the first one, you may feel lighter afterwards.
        </p>
      )}

      <div className={styles.list}>
        {entries.map((entry) => (
          <JournalEntry
            key={entry.id}
            entry={entry}
            onEdit={(e) => {
              setEditing(e);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}
