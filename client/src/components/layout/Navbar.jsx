import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <NavLink className="brand" to="/" onClick={closeMenu}>
          fun<span>ngro</span>.
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/teen" onClick={closeMenu}>For Teens</NavLink>
          <a href="/#how-it-works" onClick={closeMenu}>How it works</a>
          <NavLink className="button button-small" to="/teen" onClick={closeMenu}>
            Explore opportunities
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
