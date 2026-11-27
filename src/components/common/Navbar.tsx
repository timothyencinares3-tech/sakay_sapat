import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/logo.svg";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/browse", label: "Fare Guide" },
  { to: "/create", label: "File Complaint" },
  { to: "/tracker", label: "Track Status" },
  { to: "/admin", label: "Admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="navbar">
        <nav className="container nav-inner" aria-label="Main">
          <Link className="brand" to="/"><img src={logo} alt="" /> Pasahe<span>Guide</span></Link>
          <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>☰ Menu</button>
          <ul className={`nav-links ${open ? "open" : ""}`} id="nav-links">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end onClick={() => setOpen(false)}
                  aria-current={undefined}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  style={({ isActive }) => (isActive ? { background: "var(--yellow)", color: "var(--navy)" } : undefined)}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
