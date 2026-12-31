import { useEffect, useState } from "react";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import { getCurrentUser, logoutUser } from "./api/authApi";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        await getCurrentUser();
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsAuthenticating(false);
      }
    };
    fetchCurrentUser();
  }, []);

  const handleLoginSuccess = (newToken) => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      setIsAuthenticated(false);
    }
  };

  if (isAuthenticating) {
    return <p>Loading...</p>;
  }
  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }
  return <DashboardPage onLogout={handleLogout} />;
}
