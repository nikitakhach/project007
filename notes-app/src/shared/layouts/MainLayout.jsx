import { NavLink, Outlet } from "react-router-dom";
import styles from "./MainLayout.module.css";

export default function MainLayout() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo}>
          MyNotes
        </NavLink>
        <nav className={styles.nav}>
          <NavLink to="/notes">Notes</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
