import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PageMeta from "../components/common/PageMeta";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-page">
      <PageMeta
        title="Page Not Found"
        description="The page you requested could not be found. Browse our pre-owned car inventory at Apex Motors."
      />
      <Navbar />

      <main id="main-content" className="not-found-main">
        <section className="not-found-card" aria-labelledby="not-found-title">
          <span className="not-found-eyebrow">404 — PAGE NOT FOUND</span>
          <h1 id="not-found-title">This page could not be found.</h1>
          <p>
            The page you are looking for may have moved or no longer exists.
            Continue browsing our curated pre-owned vehicle inventory.
          </p>

          <div className="not-found-actions">
            <Link to="/cars" className="not-found-primary">
              Explore Inventory <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/" className="not-found-secondary">
              Back to Home
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;
