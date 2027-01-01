import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

const NAV_ITEMS = [
  { to: "/", label: "Overview", end: true },
  { to: "/transactions", label: "Transactions" },
  { to: "/transfer", label: "Transfer" },
  { to: "/insights", label: "Insights" },
];

export default function Navbar({ userEmail, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Brand logo */}
        <Link to="/" className="navbar__brand">
          FinVault
        </Link>

        {/* Primary Navigation */}
        {/* Navlink - changes the URL on click (no page reload) */}
        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "navbar__link--active" : "navbar__link"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right-side user controls */}
        <div className="navbar__actions">
          {userEmail && <span className="navbar__user">{userEmail}</span>}
          <button type="button" onClick={onLogout} className="navbar__logout">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
