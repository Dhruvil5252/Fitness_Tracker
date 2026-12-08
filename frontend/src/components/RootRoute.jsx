import { useAuth } from "../features/auth/hooks/useAuth.js";
import Home from "../features/workout/pages/Home.jsx";
import LandingPage from "../pages/LandingPage.jsx";

const RootRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main>
        <h1>Loading......</h1>
      </main>
    );
  }

  return user ? <Home /> : <LandingPage />;
};

export default RootRoute;
