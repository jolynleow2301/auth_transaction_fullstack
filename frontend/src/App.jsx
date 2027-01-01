import { useEffect, useState } from "react";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import { getCurrentUser, logoutUser } from "./api/authApi";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import TransactionsPage from "./pages/TransactionsPage";
import Navbar from "./components/Navbar";

function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(true);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await getCurrentUser();
        setUserEmail(res.data.email || "");
        setIsAuthenticated(true);
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error("Failed to check session:", err);
        }
        setUserEmail("");
        setIsAuthenticated(false);
      } finally {
        setIsAuthenticating(false);
      }
    };
    fetchCurrentUser();
  }, []);

  const handleLoginSuccess = () => {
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

  return (
    <Routes>
      {/* Public auth route - no navbar */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/" replace />
          ) : (
            <AuthPage onLoginSuccess={handleLoginSuccess} />
          )
        }
      />

      {/* Protected App Routes (all share persistent Navbar) */}
      <Route
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <AppLayout userEmail={userEmail} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
