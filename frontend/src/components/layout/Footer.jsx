import { Link } from "react-router-dom";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-brand-icon">A</span>
              YOUR DEALERSHIP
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
            <a href="/#about">About Us</a>
            <a href="/#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/cars">Available Cars</Link>
            <Link to="/admin/login">Admin Login</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Your Dealership. All rights reserved.
          </p>

          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
