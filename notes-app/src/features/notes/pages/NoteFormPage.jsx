import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthStore } from "../../auth/store/authStore";
import { useSectionsStore } from "../../sections/store/sectionsStore";
import { useNotesStore } from "../store/notesStore";
import NoteForm from "../components/NoteForm";

export default function NoteFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);

  const sections = useSectionsStore((state) => state.sections);
  const sectionsLoaded = useSectionsStore((state) => state.hasLoaded);
  const fetchSections = useSectionsStore((state) => state.fetchSections);

  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const hasLoaded = useNotesStore((state) => state.hasLoaded);
  const error = useNotesStore((state) => state.error);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);
  const addNote = useNotesStore((state) => state.addNote);
  const editNote = useNotesStore((state) => state.editNote);
  const clearError = useNotesStore((state) => state.clearError);

  useEffect(() => {
    clearError();
    fetchSections(user.id);
  }, [user.id, fetchSections, clearError]);

  useEffect(() => {
    if (isEdit && !hasLoaded) fetchNotes();
  }, [isEdit, hasLoaded, fetchNotes]);

  const handleSubmit = async (data) => {
    const success = isEdit
      ? await editNote(id, data, user.id)
      : await addNote(data, user);

    if (success) navigate("/notes");
  };

  if (!isEdit) {
    return (
      <section>
        <h1>New note</h1>
        <NoteForm
          sections={sections}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          submitLabel="Create note"
          error={error}
        />
      </section>
    );
  }

  if (!hasLoaded || !sectionsLoaded) return <p>Loading...</p>;

  const note = notes.find((n) => n.id === id);

  if (!note || note.userId !== user.id) {
    return <p>Note not found.</p>;
  }

  return (
    <section>
      <h1>Edit note</h1>
      <NoteForm
        key={note.id}
        sections={sections}
        defaultValues={{
          title: note.title,
          content: note.content,
          visibility: note.visibility,
          sectionId: note.sectionId || "",
        }}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        submitLabel="Save changes"
        error={error}
      />
    </section>
  );
}
