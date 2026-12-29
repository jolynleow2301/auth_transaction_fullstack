import { useState } from "react";
import { registerUser, loginUser } from "../api/authApi";

export default function AuthPage({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (isRegister) {
        await registerUser(email, password);
        setIsRegister(false);
        setAuthError("Registered! Now log in.");
      } else {
        const res = await loginUser(email, password);
        setEmail("");
        setPassword("");
        console.log("access_token is ", res.data.access_token);
        onLoginSuccess(res.data.access_token);
      }
    } catch (err) {
      console.error("Login error:", err);
      setAuthError(err.response?.data?.error || "Authentication failed.");
    }
  };

  return (
    <div
      style={{ maxWidth: 400, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h2>{isRegister ? "Register" : "Login"}</h2>
      {authError && <p style={{ color: "crimson" }}>{authError}</p>}
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">
          {isRegister ? "Create Account" : "Sign In"}
        </button>
      </form>
      <button
        onClick={() => {
          setIsRegister(!isRegister);
          setAuthError("");
        }}
        style={{ marginTop: 12 }}
      >
        {isRegister
          ? "Already have an account? Click here to login"
          : "Need an account? Click here to register"}
      </button>
    </div>
  );
}
