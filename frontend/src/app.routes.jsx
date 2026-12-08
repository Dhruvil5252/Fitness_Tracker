import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login.jsx";
import Register from "./features/auth/pages/Register.jsx";
import Profile from "./features/auth/pages/Profile.jsx";
import Protected from "./features/auth/components/Protected.jsx";
import WorkoutPlan from "./features/workout/pages/WorkoutPlan.jsx";
import RootRoute from "./components/RootRoute.jsx";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/workout",
    element: (
      <Protected>
        <WorkoutPlan />
      </Protected>
    ),
  },
  {
    path: "/",
    element: <RootRoute />,
  },
]);
