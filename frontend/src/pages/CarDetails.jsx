import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { getCarById } from "../services/carService";

import "./CarDetails.css";

function CarDetails() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState({ carId: id, index: 0 });
  const activeImageIndex = selectedImage.carId === id ? selectedImage.index : 0;

  useEffect(() => {
    const fetchCar = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getCarById(id);

        setCar(response.data);
      } catch (error) {
        console.error("Error fetching car:", error);
        setError("Unable to load car details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  if (loading) {
    return (
      <div className="car-details-page">
        <Navbar />
        <p className="car-details-message">Loading car details...</p>
        <Footer />
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="car-details-page">
        <Navbar />
        <p className="car-details-message car-details-error">
          {error || "Car not found."}
        </p>
        <Footer />
      </div>
    );
  }

  const validImages = (car.images || []).filter((img) => img?.url);
  const activeImage = validImages[activeImageIndex] || validImages[0] || null;
  const carTitle = [car.year, car.brand, car.model, car.variant]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="car-details-page">
      <Navbar />

      <main>
        {/* Car details content will be added here */}

        <section className="car-details-container">
          <div className="car-details-heading">
            <div>
              <span className="car-details-eyebrow">PRE-OWNED VEHICLE</span>

              <h1>
                {car.brand} {car.model}
              </h1>

              <p>{car.variant}</p>
            </div>

            <div className="car-details-price">
              <span>OUR PRICE</span>

              <h2>₹{car.price?.toLocaleString("en-IN")}</h2>
            </div>
          </div>

          <div className="car-details-image">
            {activeImage ? (
              <>
                <img
                  src={activeImage.url}
                  alt={`${carTitle} - photo ${activeImageIndex + 1} of ${validImages.length}`}
                  loading="lazy"
                />
                {validImages.length > 1 && (
                  <span className="car-details-image-count">
                    {activeImageIndex + 1} / {validImages.length}
                  </span>
                )}
              </>
            ) : (
              <div className="car-details-image-placeholder">
                <span className="placeholder-icon">◇</span>
                <span>IMAGE COMING SOON</span>
              </div>
            )}
          </div>

          {/* Image Gallery Thumbnails */}
          {validImages.length > 1 && (
            <div className="car-image-thumbnails">
              {validImages.map((image, index) => (
                <button
                  key={image.publicId || image._id || image.url || index}
                  type="button"
                  aria-label={`View photo ${index + 1} of ${validImages.length}`}
                  aria-pressed={activeImageIndex === index}
                  className={`car-thumbnail ${
                    activeImageIndex === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage({ carId: id, index })}
                >
                  <img
                    src={image.url}
                    alt={`${carTitle} thumbnail ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Vehicle Specifications */}
          <div className="car-specifications">
            <div className="car-specifications-heading">
              <span>VEHICLE INFORMATION</span>
              <h2>Specifications</h2>
            </div>

            <div className="car-specifications-grid">
              <div className="car-specification-item">
                <span>Manufacturing Year</span>
                <strong>{car.year}</strong>
              </div>

              <div className="car-specification-item">
                <span>Kilometres Driven</span>
                <strong>{car.kmsDriven?.toLocaleString("en-IN")} km</strong>
              </div>

              <div className="car-specification-item">
                <span>Fuel Type</span>
                <strong>{car.fuelType}</strong>
              </div>

              <div className="car-specification-item">
                <span>Transmission</span>
                <strong>{car.transmission}</strong>
              </div>

              <div className="car-specification-item">
                <span>Ownership</span>
                <strong>{car.ownership}</strong>
              </div>

              <div className="car-specification-item">
                <span>Location</span>
                <strong>{car.location}</strong>
              </div>
            </div>
          </div>

          {/* Vehicle Description */}
          <div className="car-description-section">
            <span>ABOUT THIS VEHICLE</span>

            <h2>Vehicle Overview</h2>

            <p>
              {car.description || "No description available for this vehicle."}
            </p>
          </div>

          {/* Contact Dealer */}
          <div className="car-contact-section">
            <div className="car-contact-content">
              <span>INTERESTED IN THIS CAR?</span>

              <h2>Make It Yours.</h2>

              <p>
                Contact us today to know more about this vehicle, schedule a
                visit or arrange a test drive.
              </p>
            </div>

            <div className="car-contact-actions">
              <a
                href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(
                  `Hi, I am interested in the ${car.brand} ${car.model} ${car.variant}. Please share more details.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="car-whatsapp-button"
              >
                Enquire on WhatsApp ↗
              </a>

              <a href="tel:+91XXXXXXXXXX" className="car-call-button">
                Call Dealer
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CarDetails;
