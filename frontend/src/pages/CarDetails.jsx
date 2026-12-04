import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { CarDetailsSkeleton } from "../components/common/Skeleton";
import PublicFeedbackState from "../components/common/PublicFeedbackState";
import PageMeta from "../components/common/PageMeta";

import { getCarById } from "../services/carService";
import {
  formatOwnership,
  getCarStatusMeta,
  optimizeImageUrl,
} from "../utils/carFormatters";

import "./CarDetails.css";

function CarDetails() {
  const { id } = useParams();

  const [fetchState, setFetchState] = useState({
    carId: null,
    car: null,
    notFound: false,
    error: "",
  });
  const [retryKey, setRetryKey] = useState(0);
  const [selectedImage, setSelectedImage] = useState({ carId: id, index: 0 });
  const activeImageIndex = selectedImage.carId === id ? selectedImage.index : 0;

  const loading = fetchState.carId !== id;
  const car = fetchState.carId === id ? fetchState.car : null;
  const notFound = fetchState.carId === id ? fetchState.notFound : false;
  const error = fetchState.carId === id ? fetchState.error : "";

  useEffect(() => {
    let active = true;

    getCarById(id)
      .then((response) => {
        if (!active) return;
        if (!response?.data) {
          setFetchState({ carId: id, car: null, notFound: true, error: "" });
          return;
        }
        setFetchState({
          carId: id,
          car: response.data,
          notFound: false,
          error: "",
        });
      })
      .catch((err) => {
        if (!active) return;
        const status = err?.response?.status;
        if (status === 400 || status === 404) {
          setFetchState({ carId: id, car: null, notFound: true, error: "" });
        } else {
          console.error("Error fetching car:", err);
          setFetchState({
            carId: id,
            car: null,
            notFound: false,
            error: "Unable to load car details. Please check your connection and try again.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, retryKey]);

  const handleRetry = () => {
    setFetchState({ carId: null, car: null, notFound: false, error: "" });
    setRetryKey((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="car-details-page">
        <PageMeta
          title="Vehicle Details"
          description="View vehicle specifications, photos, and pricing at Apex Motors."
        />
        <Navbar />
        <main id="main-content" className="car-details-container">
          <CarDetailsSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="car-details-page">
        <PageMeta
          title="Vehicle Details"
          description="Unable to load vehicle details right now at Apex Motors."
        />
        <Navbar />
        <main id="main-content" className="car-details-container">
          <Link to="/cars" className="car-back-link">
            ← Back to inventory
          </Link>
          <PublicFeedbackState
            variant="error"
            eyebrow="CONNECTION ERROR"
            title="Something went wrong."
            message={error}
            actionLabel="Try Again"
            onAction={handleRetry}
            linkLabel="Back to inventory"
            linkTo="/cars"
          />
        </main>
        <Footer />
      </div>
    );
  }

  if (notFound || !car) {
    return (
      <div className="car-details-page">
        <PageMeta
          title="Vehicle Not Found"
          description="This vehicle listing could not be found. Explore our available pre-owned inventory at Apex Motors."
        />
        <Navbar />
        <main id="main-content" className="car-details-container">
          <Link to="/cars" className="car-back-link">
            ← Back to inventory
          </Link>
          <PublicFeedbackState
            eyebrow="VEHICLE NOT FOUND"
            title="We could not find this vehicle."
            message="This listing may have been sold, removed, or the link you followed may be invalid."
            linkLabel="Browse Available Inventory ↗"
            linkTo="/cars"
          />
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
  const ogImage = validImages[0]
    ? optimizeImageUrl(validImages[0].url, { width: 1200 })
    : "";
  const pageDescription = `${carTitle} (${statusMeta.label}) — ${formattedPrice}, ${
    typeof car.kmsDriven === "number"
      ? `${car.kmsDriven.toLocaleString("en-IN")} km`
      : "mileage on request"
  }, ${car.fuelType || ""}, ${car.transmission || ""} in ${car.location || "our showroom"}.`;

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
      <PageMeta
        title={carTitle}
        description={pageDescription}
        image={ogImage}
        type="article"
      />
      <Navbar />

      <main id="main-content">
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
                  src={optimizeImageUrl(activeImage.url, { width: 1200 })}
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
                <span className="placeholder-icon" aria-hidden="true">
                  ◇
                </span>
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
                    src={optimizeImageUrl(image.url, { width: 320 })}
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
