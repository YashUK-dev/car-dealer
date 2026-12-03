import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { getCarById } from "../services/carService";
import { formatOwnership, getCarStatusMeta } from "../utils/carFormatters";

import "./CarDetails.css";

function CarDetails() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState({ carId: id, index: 0 });
  const activeImageIndex = selectedImage.carId === id ? selectedImage.index : 0;

  useEffect(() => {
    const fetchCar = async () => {
      try {
        setLoading(true);
        setNotFound(false);
        setError("");

        const response = await getCarById(id);

        if (!response?.data) {
          setNotFound(true);
          setCar(null);
          return;
        }

        setCar(response.data);
      } catch (err) {
        const status = err?.response?.status;
        if (status === 400 || status === 404) {
          setNotFound(true);
        } else {
          console.error("Error fetching car:", err);
          setError("Unable to load car details. Please try again.");
        }
        setCar(null);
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
        <main className="car-details-container">
          <Link to="/cars" className="car-back-link">
            ← Back to inventory
          </Link>
          <div className="car-details-state">
            <p className="car-details-message">Loading vehicle details...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="car-details-page">
        <Navbar />
        <main className="car-details-container">
          <Link to="/cars" className="car-back-link">
            ← Back to inventory
          </Link>
          <section className="car-not-found" aria-live="polite">
            <span className="car-details-eyebrow">CONNECTION ERROR</span>
            <h1>Something went wrong.</h1>
            <p>{error}</p>
            <Link to="/cars" className="car-not-found-cta">
              Back to inventory
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (notFound || !car) {
    return (
      <div className="car-details-page">
        <Navbar />
        <main className="car-details-container">
          <Link to="/cars" className="car-back-link">
            ← Back to inventory
          </Link>
          <section className="car-not-found" aria-live="polite">
            <span className="car-details-eyebrow">VEHICLE NOT FOUND</span>
            <h1>We could not find this vehicle.</h1>
            <p>
              This listing may have been sold, removed, or the link you followed
              may be invalid.
            </p>
            <Link to="/cars" className="car-not-found-cta">
              Browse Available Inventory ↗
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const validImages = (car.images || []).filter((img) => img?.url);
  const activeImage = validImages[activeImageIndex] || validImages[0] || null;
  const carTitle = [car.year, car.brand, car.model, car.variant]
    .filter(Boolean)
    .join(" ");
  const statusMeta = getCarStatusMeta(car.status);

  const dealerPhone = (import.meta.env.VITE_DEALER_PHONE || "").trim();
  const whatsappPhone = dealerPhone.replace(/\D/g, "");
  const callPhone = dealerPhone.replace(/[^\d+]/g, "");
  const carName = [car.brand, car.model, car.variant].filter(Boolean).join(" ");
  const formattedPrice =
    typeof car.price === "number"
      ? `₹${car.price.toLocaleString("en-IN")}`
      : "Price on request";
  const whatsappMessage = `Hi, I am interested in the ${car.year} ${carName} (${formattedPrice}). Please share more details.`;

  const specs = [
    { label: "Manufacturing Year", value: car.year ?? "—" },
    {
      label: "Kilometres Driven",
      value:
        typeof car.kmsDriven === "number"
          ? `${car.kmsDriven.toLocaleString("en-IN")} km`
          : "—",
    },
    { label: "Fuel Type", value: car.fuelType || "—" },
    { label: "Transmission", value: car.transmission || "—" },
    { label: "Ownership", value: formatOwnership(car.ownership) },
    { label: "Location", value: car.location || "—" },
  ];

  return (
    <div className="car-details-page">
      <Navbar />

      <main>
        <section className="car-details-container">
          <Link to="/cars" className="car-back-link">
            ← Back to inventory
          </Link>

          <div className="car-details-heading">
            <div>
              <div className="car-details-meta-row">
                <span className="car-details-eyebrow">PRE-OWNED VEHICLE</span>
                <span
                  className={`car-details-status-badge status-${statusMeta.modifier}`}
                >
                  {statusMeta.label}
                </span>
                {car.isFeatured && (
                  <span className="car-details-featured-badge">FEATURED</span>
                )}
              </div>

              <h1>
                {car.brand} {car.model}
              </h1>

              <p>{car.variant || "Standard Variant"}</p>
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

          {/* Specs & Vehicle Overview */}
          <div className="car-details-body">
            <div className="car-specifications">
              <div className="car-specifications-heading">
                <span>VEHICLE INFORMATION</span>
                <h2>Specifications</h2>
              </div>

              <div className="car-specifications-grid">
                {specs.map((spec) => (
                  <div key={spec.label} className="car-specification-item">
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="car-description-section">
              <span>ABOUT THIS VEHICLE</span>

              <h2>Vehicle Overview</h2>

              <p>
                {car.description ||
                  "No additional description has been provided for this vehicle."}
              </p>
            </div>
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
              {whatsappPhone ? (
                <a
                  href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                    whatsappMessage,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="car-whatsapp-button"
                >
                  Enquire on WhatsApp ↗
                </a>
              ) : (
                <button
                  type="button"
                  className="car-whatsapp-button"
                  disabled
                  title="Dealer phone is not configured (VITE_DEALER_PHONE)"
                >
                  Enquire on WhatsApp ↗
                </button>
              )}

              {callPhone ? (
                <a href={`tel:${callPhone}`} className="car-call-button">
                  Call Dealer
                </a>
              ) : (
                <button
                  type="button"
                  className="car-call-button"
                  disabled
                  title="Dealer phone is not configured (VITE_DEALER_PHONE)"
                >
                  Call Dealer
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CarDetails;
