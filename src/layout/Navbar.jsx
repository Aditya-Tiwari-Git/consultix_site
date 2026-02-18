import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useThemeContext } from "../hooks/themeContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/blog", label: "Blog" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  const { theme, toggleTheme } = useThemeContext();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">CT</span>
          <span className="brand-text">
            Consultix
            <small>Technologies</small>
          </span>
        </Link>

        <button className="menu-toggle" type="button" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle menu">
          <i className="fa-solid fa-bars"></i>
        </button>

        <nav className={`nav-links${open ? " open" : ""}`}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle theme">
            <i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
          </button>
        </nav>
      </div>
    </header>
  );
}
