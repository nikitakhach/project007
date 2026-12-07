import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuthStore } from "../../auth/store/authStore";
import { useTodosStore } from "../store/todosStore";
import { todoSchema } from "../schemas/todoSchema";
import Input from "../../../shared/components/Input/Input";
import Button from "../../../shared/components/Button/Button";
import styles from "./TodosPage.module.css";

const FILTERS = ["all", "active", "done"];

export default function TodosPage() {
  const user = useAuthStore((state) => state.user);

  const todos = useTodosStore((state) => state.todos);
  const hasLoaded = useTodosStore((state) => state.hasLoaded);
  const error = useTodosStore((state) => state.error);
  const fetchTodos = useTodosStore((state) => state.fetchTodos);
  const addTodo = useTodosStore((state) => state.addTodo);
  const toggleTodo = useTodosStore((state) => state.toggleTodo);
  const removeTodo = useTodosStore((state) => state.removeTodo);
  const clearDone = useTodosStore((state) => state.clearDone);

  const [filter, setFilter] = useState("all");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(todoSchema),
    defaultValues: { text: "" },
  });

  useEffect(() => {
    fetchTodos(user.id);
  }, [user.id, fetchTodos]);

  const doneCount = useMemo(() => todos.filter((t) => t.done).length, [todos]);

  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "done") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  const onSubmit = async ({ text }) => {
    const success = await addTodo({ text }, user.id);
    if (success) reset();
  };

  const progress = todos.length
    ? Math.round((doneCount / todos.length) * 100)
    : 0;

  return (
    <section className={styles.page}>
      <h1>To-do list</h1>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate>
        <div className={styles.inputWrap}>
          <Input
            label="New task"
            placeholder="What do you want to do?"
            error={errors.text?.message}
            {...register("text")}
          />
        </div>
        <Button type="submit">Add</Button>
      </form>

      {error && <div className={styles.serverError}>{error}</div>}

      {todos.length > 0 && (
        <div className={styles.progress}>
          <div className={styles.progressText}>
            {doneCount} of {todos.length} done ({progress}%)
          </div>
          <div className={styles.bar}>
            <div className={styles.fill} style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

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
        {doneCount > 0 && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => clearDone(user.id)}>
            Clear completed
          </button>
        )}
      </div>

      {hasLoaded && visibleTodos.length === 0 && (
        <p className={styles.empty}>
          {todos.length === 0
            ? "No tasks yet. Write down what you plan to do!"
            : "No tasks in this filter."}
        </p>
      )}

      <ul className={styles.list}>
        {visibleTodos.map((todo) => (
          <li key={todo.id} className={styles.item}>
            <label className={styles.check}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id, user.id)}
              />
              <span className={todo.done ? styles.doneText : ""}>
                {todo.text}
              </span>
            </label>
            <button
              type="button"
              className={styles.deleteBtn}
              onClick={() => removeTodo(todo.id, user.id)}
              aria-label="Delete task">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
