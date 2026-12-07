import { useRouteError } from "react-router-dom";
import Button from "../components/Button/Button";
import styles from "./StatusPage.module.css";

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div className={styles.page}>
      <span className={styles.code}>:(</span>
      <h1>Something went wrong</h1>
      <p className={styles.text}>
        An unexpected error occurred. Try reloading the page.
      </p>
      <Button type="button" onClick={() => window.location.assign("/")}>
        Reload app
      </Button>
    </div>
  );
}
