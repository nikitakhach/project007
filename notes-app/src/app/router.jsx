// import { createBrowserRouter } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../shared/layouts/MainLayout";

const Placeholder = ({ title }) => <h1>{title}</h1>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Placeholder title="Public Notes" /> },
      { path: "login", element: <Placeholder title="Login" /> },
      { path: "register", element: <Placeholder title="Register" /> },
      { path: "notes", element: <Placeholder title="My Notes" /> },
    ],
  },
]);

export default router;
