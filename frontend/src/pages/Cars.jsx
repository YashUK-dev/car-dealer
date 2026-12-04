import { useEffect, useState } from "react";
import { motion } from "motion/react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CarCard from "../components/cars/CarCard";
import PriceRangeSlider from "../components/cars/PriceRangeSlider";
import { CarCardSkeletonGrid } from "../components/common/Skeleton";
import PublicFeedbackState from "../components/common/PublicFeedbackState";
import PageMeta from "../components/common/PageMeta";

import { getCars } from "../services/carService";

import "./Cars.css";

function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalCars, setTotalCars] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [retryKey, setRetryKey] = useState(0);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000000);
  const [sort, setSort] = useState("");

  // Fetch cars whenever a search, filter, page, or retry changes
  useEffect(() => {
    let active = true;

    const timer = setTimeout(() => {
      getCars({
        search,
        fuelType,
        transmission,
        minPrice,
        maxPrice,
        sort,
        page: currentPage,
        limit: 6,
      })
        .then((response) => {
          if (!active) return;
          setTotalPages(Math.max(1, response?.totalPages || 1));
          setCars(response?.data || []);
          setTotalCars(response?.totalCars || 0);
          setError("");
        })
        .catch((err) => {
          if (!active) return;
          console.error("Error fetching cars:", err);
          setError(
            "Unable to load the inventory right now. Please check your connection and try again.",
          );
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, fuelType, transmission, minPrice, maxPrice, sort, currentPage, retryKey]);

  const handleFilterChange = (setter) => (valueOrEvent) => {
    const nextVal =
      typeof valueOrEvent === "object" && valueOrEvent?.target
        ? valueOrEvent.target.value
        : valueOrEvent;
    setter(nextVal);
    setCurrentPage(1);
    setLoading(true);
  };

  const handleClearFilters = () => {
    setSearch("");
    setFuelType("");
    setTransmission("");
    setMinPrice(0);
    setMaxPrice(5000000);
    setSort("");
    setCurrentPage(1);
    setLoading(true);
  };

  const handleRetry = () => {
    setError("");
    setLoading(true);
    setRetryKey((prev) => prev + 1);
  };

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    setLoading(true);
  };

  const hasActiveFilters =
    Boolean(search.trim()) ||
    Boolean(fuelType) ||
    Boolean(transmission) ||
    Boolean(sort) ||
    minPrice > 0 ||
    maxPrice < 5000000;

  return (
    <div className="cars-page">
      <PageMeta
        title="Browse Inventory"
        description="Search and filter quality pre-owned cars by price, fuel type, transmission, and mileage at Apex Motors."
      />
      <Navbar />

      <main id="main-content">
        {/* Page Header */}
        <section className="cars-hero">
          <motion.div
            className="cars-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="cars-eyebrow">EXPLORE OUR COLLECTION</span>

            <h1>
              Find Your Perfect
              <span> Pre-Owned Car.</span>
            </h1>

            <p>
              Browse our collection of carefully selected pre-owned vehicles and
              find the right car for you.
            </p>
          </motion.div>
        </section>

        {/* Inventory Section */}
        <section className="cars-inventory-section">
          <div className="cars-inventory-container">
            {/* Inventory Heading */}
            <div className="cars-inventory-header">
              <div>
                <span className="cars-section-eyebrow">OUR INVENTORY</span>

                <h2>Available Cars</h2>
              </div>

              {!loading && !error && (
                <span className="cars-count">{totalCars} Cars Found</span>
              )}
            </div>

            {/* Search Bar */}
            <div className="cars-search-wrapper">
              <label htmlFor="cars-search-input" className="sr-only">
                Search vehicles by brand or model
              </label>
              <input
                id="cars-search-input"
                type="text"
                className="cars-search-input"
                placeholder="Search by car brand or model..."
                value={search}
                onChange={handleFilterChange(setSearch)}
              />

              <span className="cars-search-icon" aria-hidden="true">
                ⌕
              </span>
            </div>

            {/* Filters */}
            <div className="cars-filter-group">
              <select
                aria-label="Filter by fuel type"
                className="cars-filter-select"
                value={fuelType}
                onChange={handleFilterChange(setFuelType)}
              >
                <option value="">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>

              <select
                aria-label="Filter by transmission"
                className="cars-filter-select"
                value={transmission}
                onChange={handleFilterChange(setTransmission)}
              >
                <option value="">All Transmissions</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>

              <select
                aria-label="Sort vehicles"
                className="cars-filter-select"
                value={sort}
                onChange={handleFilterChange(setSort)}
              >
                <option value="">Sort By</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="year_desc">Newest First</option>
                <option value="kms_asc">Lowest Kilometres</option>
              </select>

              <button
                type="button"
                className="cars-clear-filters"
                onClick={handleClearFilters}
              >
                Clear Filters
              </button>

              <PriceRangeSlider
                min={0}
                max={5000000}
                step={50000}
                minValue={minPrice}
                maxValue={maxPrice}
                onMinChange={handleFilterChange(setMinPrice)}
                onMaxChange={handleFilterChange(setMaxPrice)}
              />
            </div>

            {/* Car Inventory */}
            {loading ? (
              <CarCardSkeletonGrid count={6} className="cars-grid" />
            ) : error ? (
              <PublicFeedbackState
                variant="error"
                eyebrow="CONNECTION ERROR"
                title="Unable to load vehicles"
                message={error}
                actionLabel="Try Again"
                onAction={handleRetry}
              />
            ) : cars.length === 0 ? (
              <PublicFeedbackState
                eyebrow="NO MATCHES"
                title="No vehicles match your selection"
                message={
                  hasActiveFilters
                    ? "Try broadening your search, adjusting the price range, or clearing active filters."
                    : "There are currently no vehicles listed in the inventory."
                }
                actionLabel={
                  hasActiveFilters ? "Reset All Filters" : "Refresh Inventory"
                }
                onAction={hasActiveFilters ? handleClearFilters : handleRetry}
              />
            ) : (
              <motion.div
                className="cars-grid"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.12,
                    },
                  },
                }}
              >
                {cars.map((car) => (
                  <motion.div
                    key={car._id}
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 25,
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.55,
                        },
                      },
                    }}
                  >
                    <CarCard car={car} />
                  </motion.div>
                ))}
              </motion.div>
            )}

            {!loading && !error && totalPages > 1 && (
              <div className="cars-pagination">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Cars;
