import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../shared/layouts/MainLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import PublicNotesPage from "../features/notes/pages/PublicNotesPage";
import NotesPage from "../features/notes/pages/NotesPage";
import NoteFormPage from "../features/notes/pages/NoteFormPage";
import SectionsPage from '../features/sections/pages/SectionsPage';
import TodosPage from "../features/todos/pages/TodosPage";
import JournalPage from "../features/journal/pages/JournalPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <PublicNotesPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "notes", element: <NotesPage /> },
          { path: "notes/new", element: <NoteFormPage /> },
          { path: "notes/:id/edit", element: <NoteFormPage /> },
          { path: "sections", element: <SectionsPage /> },
          { path: "todos", element: <TodosPage /> },
          { path: "journal", element: <JournalPage /> },
        ],
      },
    ],
  },
]);

export default router;
