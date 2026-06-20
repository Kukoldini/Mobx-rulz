import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./Router";

export function RouterProvider() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}