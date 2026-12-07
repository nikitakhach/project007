import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { journalSchema, MOODS } from "../schemas/journalSchema";
import Textarea from "../../../shared/components/Textarea/Textarea";
import Button from "../../../shared/components/Button/Button";
import styles from "./JournalForm.module.css";

const emptyValues = { mood: "okay", content: "" };

export default function JournalForm({
  defaultValues = emptyValues,
  onSubmit,
  onCancel,
  isLoading,
  submitLabel,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(journalSchema), defaultValues });

  const submit = async (data) => {
    const success = await onSubmit(data);
    if (success) reset(emptyValues);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(submit)} noValidate>
      <div className={styles.moods}>
        <span className={styles.label}>How are you feeling?</span>
        <div className={styles.moodList}>
          {MOODS.map((mood) => (
            <label key={mood.value} className={styles.mood}>
              <input type="radio" value={mood.value} {...register("mood")} />
              <span className={styles.moodBox} title={mood.label}>
                {mood.emoji}
              </span>
            </label>
          ))}
        </div>
        {errors.mood && (
          <span className={styles.error}>{errors.mood.message}</span>
        )}
      </div>

      <Textarea
        label="Write about your day, or anything on your mind"
        error={errors.content?.message}
        {...register("content")}
      />

      <div className={styles.actions}>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
