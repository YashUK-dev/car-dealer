import { Link } from "react-router-dom";
import { motion } from "motion/react";

import "./CarCard.css";

function CarCard({ car }) {
  const carImage = car.images?.[0]?.url;

  return (
    <motion.article
      className="car-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Link to={`/cars/${car._id}`} className="car-card-link">
        <div className="car-card-image">
          {carImage ? (
            <img
              src={carImage}
              alt={`${car.brand} ${car.model}`}
              loading="lazy"
            />
          ) : (
            <div className="car-image-placeholder">
              <span className="placeholder-icon">◇</span>
              <span>IMAGE COMING SOON</span>
            </div>
          )}

          {car.isFeatured && (
            <span className="car-featured-badge">FEATURED</span>
          )}
        </div>

        <div className="car-card-content">
          <span className="car-card-year">{car.year}</span>

          <h3 className="car-card-title">
            {car.brand} {car.model}
          </h3>

          <p className="car-card-variant">
            {car.variant || "Variant details unavailable"}
          </p>

          <div className="car-card-specs">
            <span>{car.kmsDriven?.toLocaleString("en-IN")} km</span>
            <span>{car.fuelType}</span>
            <span>{car.transmission}</span>
          </div>

          <div className="car-card-footer">
            <span className="car-card-price">
              ₹{car.price?.toLocaleString("en-IN")}
            </span>

            <span className="car-card-arrow">↗</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default CarCard;
