import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";

import Navbar from "../components/layout/Navbar";
import PageMeta from "../components/common/PageMeta";
import BlurText from "../components/common/BlurText";
import FeaturedCars from "../components/cars/FeaturedCars";
import AboutSection from "../components/layout/AboutSection";
import WhyChooseUs from "../components/layout/WhyChooseUs";
import ContactSection from "../components/layout/ContactSection";
import Footer from "../components/layout/Footer";

import "./Home.css";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return (
    <div className="home-page">
      <PageMeta
        title="Apex Motors | Curated Pre-Owned Vehicles"
        description="Discover carefully selected pre-owned cars with transparent pricing, quality inspection, and personal assistance at Apex Motors."
      />
      <Navbar />

      <main id="main-content">
        <section className="hero-section">
          {/* Left side: Hero content */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="hero-tagline">QUALITY PRE-OWNED CARS</span>

            <div className="hero-heading">
              <BlurText
                text="Drive Better."
                className="hero-title"
                animateBy="words"
                direction="top"
                delay={120}
                stepDuration={0.4}
                blur={8}
                distance={25}
                trigger="load"
              />

              <BlurText
                text="Spend Smarter."
                className="hero-title"
                animateBy="words"
                direction="top"
                delay={180}
                stepDuration={0.45}
                blur={8}
                distance={25}
                trigger="load"
              />
            </div>

            <p className="hero-description">
              Discover carefully selected pre-owned cars with quality,
              transparency and exceptional value.
            </p>

            {/* Call-to-action buttons */}
            <div className="hero-actions">
              <Link to="/cars" className="hero-button primary-button">
                Explore Inventory <span>↗</span>
              </Link>

              <a href="#contact" className="hero-button secondary-button">
                Contact Us
              </a>
            </div>

            {/* Trust indicators */}
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-icon">✓</span>
                <span>Inspected Cars</span>
              </div>

              <div className="trust-item">
                <span className="trust-icon">₹</span>
                <span>Transparent Pricing</span>
              </div>

              <div className="trust-item">
                <span className="trust-icon">✆</span>
                <span>Dedicated Support</span>
              </div>
            </div>
          </motion.div>

          {/* Right side: Vehicle showcase */}
          <motion.div
            className="hero-visual"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="hero-visual-placeholder">
              <span>VEHICLE SHOWCASE</span>
            </div>
          </motion.div>
        </section>
        <FeaturedCars />
        <AboutSection />
        <WhyChooseUs />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
