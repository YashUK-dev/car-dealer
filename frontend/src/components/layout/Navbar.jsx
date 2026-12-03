import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      {/* Dealership branding */}
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">A</span>
        <span className="brand-name">YOUR DEALERSHIP</span>
      </Link>

      {/* Navigation links */}
      <nav className="navbar-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/cars">Browse Cars</NavLink>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </nav>

      {/* CTA */}
      <Link to="/cars" className="navbar-cta">
        Explore Inventory <span>↗</span>
      </Link>
    </header>
  );
}

export default Navbar;
