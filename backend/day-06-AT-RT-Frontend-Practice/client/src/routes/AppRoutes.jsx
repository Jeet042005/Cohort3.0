import { createBrowserRouter } from "react-router";
import Register from "../features/auth/ui/Register";
import Login from "../features/auth/ui/Login";
import Profile from "../shared/ui/Profile";

const router = createBrowserRouter([
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
]);

export default router;
