import { RouterProvider } from "react-router-dom";
import router from "./router";
import useApplyTheme from "../features/theme/hooks/useApplyTheme";

export default function App() {
  useApplyTheme();
  return <RouterProvider router={router} />;
}
// import { RouterProvider } from "react-router-dom";
