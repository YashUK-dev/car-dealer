import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import { getCars } from "../../services/carService";
import CarCard from "./CarCard";
import { CarCardSkeletonGrid } from "../common/Skeleton";
import PublicFeedbackState from "../common/PublicFeedbackState";

import "./FeaturedCars.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function FeaturedCars() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;

    getCars({ limit: 50 })
      .then((response) => {
        if (!active) return;
        const filteredCars = (response?.data || []).filter(
          (car) => car.isFeatured && car.status === "AVAILABLE",
        );
        setFeaturedCars(filteredCars);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        console.error("Error fetching featured cars:", err);
        setError("Unable to load featured vehicles right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retryKey]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRetryKey((prev) => prev + 1);
  };

  return (
    <section className="featured-section">
      <div className="featured-container">
        <motion.div
          className="featured-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <div>
            <span className="section-eyebrow">HANDPICKED FOR YOU</span>

            <h2 className="featured-title">Featured Vehicles</h2>

            <p className="featured-description">
              Explore some of our carefully selected pre-owned cars.
            </p>
          </div>

          <Link to="/cars" className="featured-view-all">
            View All Cars <span aria-hidden="true">↗</span>
          </Link>
        </motion.div>

        {loading ? (
          <CarCardSkeletonGrid count={3} className="featured-grid" />
        ) : error ? (
          <PublicFeedbackState
            variant="error"
            eyebrow="UNABLE TO LOAD"
            title="Could not fetch featured cars"
            message={error}
            actionLabel="Try Again"
            onAction={handleRetry}
            linkLabel="Browse All Cars ↗"
            linkTo="/cars"
          />
        ) : featuredCars.length === 0 ? (
          <PublicFeedbackState
            eyebrow="SHOWCASE"
            title="No featured cars right now"
            message="Explore our full dealership inventory to view all available vehicles."
            linkLabel="Explore All Inventory ↗"
            linkTo="/cars"
          />
        ) : (
          <motion.div
            className="featured-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {featuredCars.slice(0, 3).map((car) => (
              <motion.div key={car._id} variants={itemVariants}>
                <CarCard car={car} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default FeaturedCars;
