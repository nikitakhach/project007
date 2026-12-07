import { Link } from "react-router-dom";
import Button from "../components/Button/Button";
import styles from "./StatusPage.module.css";

export default function NotFoundPage() {
  return (
    <div className={styles.page}>
      <span className={styles.code}>404</span>
      <h1>Page not found</h1>
      <p className={styles.text}>
        The page you are looking for does not exist or was moved.
      </p>
      <Link to="/">
        <Button type="button">Back to home</Button>
      </Link>
    </div>
  );
}
