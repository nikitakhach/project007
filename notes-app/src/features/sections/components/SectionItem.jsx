import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { sectionSchema } from "../schemas/sectionSchema";
import Input from "../../../shared/components/Input/Input";
import Button from "../../../shared/components/Button/Button";
import styles from "./SectionItem.module.css";

export default function SectionItem({
  section,
  noteCount,
  onRename,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(sectionSchema),
    defaultValues: { name: section.name },
  });

  const onSubmit = async ({ name }) => {
    const success = await onRename(section.id, { name });
    if (success) setIsEditing(false);
  };

  const handleCancel = () => {
    reset({ name: section.name });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className={styles.item}>
        <form
          className={styles.editForm}
          onSubmit={handleSubmit(onSubmit)}
          noValidate>
          <Input
            label="Section name"
            error={errors.name?.message}
            {...register("name")}
          />
          <div className={styles.actions}>
            <Button type="submit">Save</Button>
            <Button type="button" variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <span className={styles.name}>{section.name}</span>
        <span className={styles.count}>
          {noteCount} {noteCount === 1 ? "note" : "notes"}
        </span>
      </div>
      <div className={styles.actions}>
        <Button
          type="button"
          variant="ghost"
          onClick={() => setIsEditing(true)}>
          Rename
        </Button>
        <Button type="button" variant="ghost" onClick={() => onDelete(section)}>
          Delete
        </Button>
      </div>
    </li>
  );
}
