import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../shared/layouts/MainLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import PublicNotesPage from "../features/notes/pages/PublicNotesPage";
import NotesPage from "../features/notes/pages/NotesPage";
import NoteFormPage from "../features/notes/pages/NoteFormPage";
import SectionsPage from "../features/sections/pages/SectionsPage";
import TodosPage from "../features/todos/pages/TodosPage";
import JournalPage from "../features/journal/pages/JournalPage";
import ThemePage from "../features/theme/pages/ThemePage";
import NotFoundPage from "../shared/pages/NotFoundPage";
import ErrorPage from "../shared/pages/ErrorPage";
import TrashPage from "../features/trash/pages/TrashPage";


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <PublicNotesPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "theme", element: <ThemePage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "notes", element: <NotesPage /> },
          { path: "notes/new", element: <NoteFormPage /> },
          { path: "notes/:id/edit", element: <NoteFormPage /> },
          { path: "sections", element: <SectionsPage /> },
          { path: "todos", element: <TodosPage /> },
          { path: "journal", element: <JournalPage /> },
          { path: "trash", element: <TrashPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default router;
