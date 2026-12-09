import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { todoSchema } from "../schemas/todoSchema";
import Input from "../../../shared/components/Input/Input";
import Button from "../../../shared/components/Button/Button";
import styles from "./TodoItem.module.css";

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(todoSchema),
    defaultValues: { text: todo.text },
  });

  const startEditing = () => {
    reset({ text: todo.text });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    reset({ text: todo.text });
    setIsEditing(false);
  };

  const onSubmit = async ({ text }) => {
    const success = await onEdit(todo.id, { text });
    if (success) setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className={styles.item}>
        <form
          className={styles.editForm}
          onSubmit={handleSubmit(onSubmit)}
          noValidate>
          <Input
            label="Edit task"
            autoFocus
            error={errors.text?.message}
            {...register("text")}
          />
          <div className={styles.actions}>
            <Button type="submit">Save</Button>
            <Button type="button" variant="ghost" onClick={cancelEditing}>
              Cancel
            </Button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.done ? styles.doneText : ""}>{todo.text}</span>
      </label>

      <div className={styles.iconBtns}>
        <button
          type="button"
          className={styles.iconBtn}
          onClick={startEditing}
          aria-label="Edit task"
          title="Edit">
          ✎
        </button>
        <button
          type="button"
          className={`${styles.iconBtn} ${styles.danger}`}
          onClick={() => onDelete(todo.id)}
          aria-label="Move task to trash"
          title="Move to trash">
          ✕
        </button>
      </div>
    </li>
  );
}
