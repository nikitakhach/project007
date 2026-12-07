import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { noteSchema } from "../schemas/noteSchema";
import Input from "../../../shared/components/Input/Input";
import Textarea from "../../../shared/components/Textarea/Textarea";
import Button from "../../../shared/components/Button/Button";
import styles from "./NoteForm.module.css";

const emptyValues = {
  title: "",
  content: "",
  visibility: "private",
  sectionId: "",
};

export default function NoteForm({
  defaultValues = emptyValues,
  sections = [],
  onSubmit,
  isLoading,
  submitLabel,
  error,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(noteSchema), defaultValues });

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {error && <div className={styles.serverError}>{error}</div>}

      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title")}
      />
      <Textarea
        label="Content"
        error={errors.content?.message}
        {...register("content")}
      />

      <div className={styles.field}>
        <label className={styles.label}>Section</label>
        <select className={styles.select} {...register("sectionId")}>
          <option value="">No section</option>
          {sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Visibility</label>
        <select className={styles.select} {...register("visibility")}>
          <option value="private">Private (only me)</option>
          <option value="public">Public (everyone can see)</option>
        </select>
        {errors.visibility && (
          <span className={styles.error}>{errors.visibility.message}</span>
        )}
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
