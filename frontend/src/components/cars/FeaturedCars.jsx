import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import { getCars } from "../../services/carService";
import CarCard from "./CarCard";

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

  useEffect(() => {
    const fetchFeaturedCars = async () => {
      try {
        const response = await getCars();

        const filteredCars = response.data.filter(
          (car) => car.isFeatured && car.status === "AVAILABLE",
        );

        setFeaturedCars(filteredCars);
      } catch (error) {
        console.error("Error fetching featured cars:", error);
        setError("Unable to load featured cars. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedCars();
  }, []);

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
            View All Cars <span>↗</span>
          </Link>
        </motion.div>

        {loading ? (
          <p className="featured-message">Loading featured cars...</p>
        ) : error ? (
          <p className="featured-message">{error}</p>
        ) : featuredCars.length === 0 ? (
          <p className="featured-message">
            No featured cars are currently available.
          </p>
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
