import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { DEALERSHIP_NAME } from "../../utils/carFormatters";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="top" className="navbar">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="navbar-inner">
        {/* Dealership branding */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">
            A
          </span>
          <span className="brand-name">{DEALERSHIP_NAME.toUpperCase()}</span>
        </Link>

        {/* Desktop navigation links */}
        <nav className="navbar-links" aria-label="Primary navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/cars">Browse Cars</NavLink>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </nav>

        <div className="navbar-actions">
          {/* Desktop CTA */}
          <Link to="/cars" className="navbar-cta">
            Explore Inventory <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile hamburger button */}
          <button
            ref={toggleRef}
            type="button"
            className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggle-bar" />
            <span className="navbar-toggle-bar" />
            <span className="navbar-toggle-bar" />
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          className="navbar-mobile-menu"
          aria-label="Mobile navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/cars" onClick={closeMenu}>
            Browse Cars
          </NavLink>
          <Link to="/#about" onClick={closeMenu}>
            About
          </Link>
          <Link to="/#contact" onClick={closeMenu}>
            Contact
          </Link>
          <Link
            to="/cars"
            className="navbar-mobile-cta"
            onClick={closeMenu}
          >
            Explore Inventory <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
