import { useEffect, useState } from "react";
import { useAuthStore } from "../../auth/store/authStore";
import { useNotesStore } from "../../notes/store/notesStore";
import { useTodosStore } from "../../todos/store/todosStore";
import { useJournalStore } from "../../journal/store/journalStore";
import Button from "../../../shared/components/Button/Button";
import styles from "./TrashPage.module.css";

const formatDate = (iso) =>
  new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export default function TrashPage() {
  const user = useAuthStore((state) => state.user);

  const notesTrash = useNotesStore((state) => state.trash);
  const fetchNotesTrash = useNotesStore((state) => state.fetchTrash);
  const restoreNote = useNotesStore((state) => state.restoreNote);
  const deleteNoteForever = useNotesStore((state) => state.deleteNoteForever);

  const todosTrash = useTodosStore((state) => state.trash);
  const fetchTodosTrash = useTodosStore((state) => state.fetchTrash);
  const restoreTodo = useTodosStore((state) => state.restoreTodo);
  const deleteTodoForever = useTodosStore((state) => state.deleteTodoForever);

  const entriesTrash = useJournalStore((state) => state.trash);
  const fetchEntriesTrash = useJournalStore((state) => state.fetchTrash);
  const restoreEntry = useJournalStore((state) => state.restoreEntry);
  const deleteEntryForever = useJournalStore(
    (state) => state.deleteEntryForever,
  );

  const [tab, setTab] = useState("notes");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      fetchNotesTrash(user.id),
      fetchTodosTrash(user.id),
      fetchEntriesTrash(user.id),
    ]).then(() => setLoaded(true));
  }, [user.id, fetchNotesTrash, fetchTodosTrash, fetchEntriesTrash]);

  const tabs = {
    notes: {
      label: "Notes",
      items: notesTrash,
      getTitle: (item) => item.title,
      getText: (item) => item.content,
      restore: (id) => restoreNote(id, user.id),
      remove: (id) => deleteNoteForever(id, user.id),
    },
    todos: {
      label: "To-dos",
      items: todosTrash,
      getTitle: (item) => item.text,
      getText: () => "",
      restore: (id) => restoreTodo(id, user.id),
      remove: (id) => deleteTodoForever(id, user.id),
    },
    journal: {
      label: "Journal",
      items: entriesTrash,
      getTitle: () => "Journal entry",
      getText: (item) => item.content,
      restore: (id) => restoreEntry(id, user.id),
      remove: (id) => deleteEntryForever(id, user.id),
    },
  };

  const current = tabs[tab];
  const totalCount =
    notesTrash.length + todosTrash.length + entriesTrash.length;

  const handleDeleteForever = (item) => {
    if (window.confirm("Delete permanently? This cannot be undone.")) {
      current.remove(item.id);
    }
  };

  const handleEmptyTrash = async () => {
    const message = `Permanently delete all ${totalCount} items in trash? This cannot be undone.`;
    if (!window.confirm(message)) return;

    for (const note of notesTrash) await deleteNoteForever(note.id, user.id);
    for (const todo of todosTrash) await deleteTodoForever(todo.id, user.id);
    for (const entry of entriesTrash)
      await deleteEntryForever(entry.id, user.id);
  };

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Trash</h1>
          <p className={styles.subtitle}>
            Deleted items stay here until you restore them or delete them
            forever.
          </p>
        </div>
        {totalCount > 0 && (
          <Button type="button" variant="ghost" onClick={handleEmptyTrash}>
            Empty trash
          </Button>
        )}
      </div>

      <div className={styles.tabs}>
        {Object.entries(tabs).map(([key, value]) => (
          <button
            key={key}
            type="button"
            className={`${styles.tab} ${tab === key ? styles.active : ""}`}
            onClick={() => setTab(key)}>
            {value.label} ({value.items.length})
          </button>
        ))}
      </div>

      {loaded && current.items.length === 0 && (
        <p className={styles.empty}>Nothing here.</p>
      )}

      <ul className={styles.list}>
        {current.items.map((item) => {
          const text = current.getText(item);

          return (
            <li key={item.id} className={styles.item}>
              <div className={styles.info}>
                <span className={styles.title}>{current.getTitle(item)}</span>
                {text && <p className={styles.preview}>{text}</p>}
                <span className={styles.meta}>
                  Deleted {formatDate(item.deletedAt)}
                </span>
              </div>

              <div className={styles.actions}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => current.restore(item.id)}>
                  Restore
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => handleDeleteForever(item)}>
                  Delete forever
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
