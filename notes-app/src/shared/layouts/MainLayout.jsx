// import { NavLink, Outlet } from "react-router-dom";
// import styles from "./MainLayout.module.css";

// export default function MainLayout() {
//   return (
//     <div className={styles.wrapper}>
//       <header className={styles.header}>
//         <NavLink to="/" className={styles.logo}>
//           MyNotes
//         </NavLink>
//         <nav className={styles.nav}>
//           <NavLink to="/notes">Notes</NavLink>
//           <NavLink to="/login">Login</NavLink>
//           <NavLink to="/register">Register</NavLink>
//         </nav>
//       </header>
//       <main className={styles.main}>
//         <Outlet />
//       </main>
//     </div>
//   );
// }

import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/authStore";
import Button from "../components/Button/Button";
import styles from "./MainLayout.module.css";

export default function MainLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo}>
          MyNotes
        </NavLink>

        <nav className={styles.nav}>
          {user ? (
            <>
              <NavLink to="/notes">Notes</NavLink>
              <NavLink to="/sections">Sections</NavLink>
              <NavLink to="/todos">To-do</NavLink>
              <NavLink to="/journal">Journal</NavLink>
              <span className={styles.userName}>{user.name}</span>
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
