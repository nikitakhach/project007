// // import { createBrowserRouter } from "react-router-dom";
// import { createBrowserRouter } from "react-router-dom";
// import MainLayout from "../shared/layouts/MainLayout";

// const Placeholder = ({ title }) => <h1>{title}</h1>;

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <MainLayout />,
//     children: [
//       { index: true, element: <Placeholder title="Public Notes" /> },
//       { path: "login", element: <Placeholder title="Login" /> },
//       { path: "register", element: <Placeholder title="Register" /> },
//       { path: "notes", element: <Placeholder title="My Notes" /> },
//     ],
//   },
// ]);

// export default router;
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../shared/layouts/MainLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

const Placeholder = ({ title }) => <h1>{title}</h1>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Placeholder title="Public Notes" /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "notes", element: <Placeholder title="My Notes" /> },
        ],
      },
    ],
  },
]);

export default router;