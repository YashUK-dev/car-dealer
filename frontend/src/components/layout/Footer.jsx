import { Link } from "react-router-dom";

import { DEALERSHIP_NAME } from "../../utils/carFormatters";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-brand-icon" aria-hidden="true">
                A
              </span>
              {DEALERSHIP_NAME.toUpperCase()}
            </Link>

            <p>
              Find the right pre-owned car with confidence. Quality vehicles and
              a straightforward buying experience.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/cars">Browse Cars</Link>
            <Link to="/#about">About Us</Link>
            <Link to="/#contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/cars">Available Cars</Link>
            <Link to="/admin/login">Admin Login</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {CURRENT_YEAR} {DEALERSHIP_NAME}. All rights reserved.</p>

          <a href="#top" onClick={handleBackToTop}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
