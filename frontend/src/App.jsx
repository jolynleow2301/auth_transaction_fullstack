import { useState } from "react";
import AuthPage from "./pages/AuthPage";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };
  if (!token) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }
}
