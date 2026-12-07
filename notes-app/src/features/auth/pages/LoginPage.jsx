import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate } from "react-router-dom";
import { loginSchema } from "../schemas/authSchemas";
import { useAuthStore } from "../store/authStore";
import Input from "../../../shared/components/Input/Input";
import Button from "../../../shared/components/Button/Button";
import styles from "./AuthPage.module.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(loginSchema) });

  useEffect(() => {
    clearError();
  }, [clearError]);

  const onSubmit = async (data) => {
    const success = await login(data);
    if (success) navigate("/notes");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome back</h1>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate>
        {error && <div className={styles.serverError}>{error}</div>}

        <Input
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Password"
          type="password"
          error={errors.password?.message}
          {...register("password")}
        />

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Login"}
        </Button>
      </form>

      <p className={styles.footer}>
        No account yet? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
