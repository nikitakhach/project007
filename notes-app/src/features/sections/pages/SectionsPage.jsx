import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuthStore } from "../../auth/store/authStore";
import { useNotesStore } from "../../notes/store/notesStore";
import { useSectionsStore } from "../store/sectionsStore";
import { sectionSchema } from "../schemas/sectionSchema";
import SectionItem from "../components/SectionItem";
import Input from "../../../shared/components/Input/Input";
import Button from "../../../shared/components/Button/Button";
import styles from "./SectionsPage.module.css";

export default function SectionsPage() {
  const user = useAuthStore((state) => state.user);

  const notes = useNotesStore((state) => state.notes);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);
  const clearSectionFromNotes = useNotesStore(
    (state) => state.clearSectionFromNotes,
  );

  const sections = useSectionsStore((state) => state.sections);
  const hasLoaded = useSectionsStore((state) => state.hasLoaded);
  const error = useSectionsStore((state) => state.error);
  const fetchSections = useSectionsStore((state) => state.fetchSections);
  const addSection = useSectionsStore((state) => state.addSection);
  const editSection = useSectionsStore((state) => state.editSection);
  const removeSection = useSectionsStore((state) => state.removeSection);
  const clearError = useSectionsStore((state) => state.clearError);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(sectionSchema),
    defaultValues: { name: "" },
  });

  useEffect(() => {
    clearError();
    fetchSections(user.id);
    fetchNotes();
  }, [user.id, fetchSections, fetchNotes, clearError]);

  const noteCounts = useMemo(() => {
    const counts = {};
    notes
      .filter((n) => n.userId === user.id && n.sectionId)
      .forEach((n) => {
        counts[n.sectionId] = (counts[n.sectionId] || 0) + 1;
      });
    return counts;
  }, [notes, user.id]);

  const onSubmit = async ({ name }) => {
    const success = await addSection({ name }, user.id);
    if (success) reset();
  };

  const handleRename = (id, data) => editSection(id, data, user.id);

  const handleDelete = async (section) => {
    const message = `Delete section "${section.name}"? Its notes will not be deleted.`;
    if (!window.confirm(message)) return;

    const success = await removeSection(section.id, user.id);
    if (success) await clearSectionFromNotes(section.id, user.id);
  };

  return (
    <section>
      <h1 className={styles.title}>Sections</h1>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate>
        <div className={styles.inputWrap}>
          <Input
            label="New section"
            placeholder="e.g. Goals, Study, Ideas"
            error={errors.name?.message}
            {...register("name")}
          />
        </div>
        <Button type="submit">Add</Button>
      </form>

      {error && <div className={styles.serverError}>{error}</div>}

      {hasLoaded && sections.length === 0 && (
        <p className={styles.empty}>
          No sections yet. Create your first one above.
        </p>
      )}

      <ul className={styles.list}>
        {sections.map((section) => (
          <SectionItem
            key={section.id}
            section={section}
            noteCount={noteCounts[section.id] || 0}
            onRename={handleRename}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </section>
  );
}
