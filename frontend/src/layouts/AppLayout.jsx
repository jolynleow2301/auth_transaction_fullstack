import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AppLayout({ userEmail, onLogout }) {
  return (
    <div>
      <Navbar userEmail={userEmail} onLogout={onLogout} />
      <main style={{ maxWidth: 1120, margin: "0 auto", padding: "24px" }}>
        <Outlet />
      </main>
    </div>
  );
}
