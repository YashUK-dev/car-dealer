import { useEffect, useState } from "react";
import { motion } from "motion/react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CarCard from "../components/cars/CarCard";
import PriceRangeSlider from "../components/cars/PriceRangeSlider";

import { getCars } from "../services/carService";

import "./Cars.css";

function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalCars, setTotalCars] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000000);
  const [sort, setSort] = useState("");

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, fuelType, transmission, minPrice, maxPrice, sort]);

  // Fetch cars whenever a search or filter changes
  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getCars({
          search,
          fuelType,
          transmission,
          minPrice,
          maxPrice,
          sort,
          page: currentPage,
          limit: 6,
        });
        setTotalPages(response.totalPages);

        setCars(response.data);
        setTotalCars(response.totalCars);
      } catch (error) {
        console.error("Error fetching cars:", error);
        setError("Unable to load cars. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchCars();
    }, 400);

    return () => clearTimeout(timer);
  }, [search, fuelType, transmission, minPrice, maxPrice, sort, currentPage]);

  return (
    <div className="cars-page">
      <Navbar />

      <main>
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

          {/* Pagination */}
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
              <input
                type="text"
                className="cars-search-input"
                placeholder="Search by car brand or model..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <span className="cars-search-icon">⌕</span>
            </div>

            {/* Filters */}
            <div className="cars-filter-group">
              {/* Fuel Type */}
              <select
                className="cars-filter-select"
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
              >
                <option value="">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
              </select>

              {/* Transmission */}
              <select
                className="cars-filter-select"
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
              >
                <option value="">All Transmissions</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>

              {/* Sort By */}
              <select
                className="cars-filter-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="">Sort By</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="year_desc">Newest First</option>
                <option value="kms_asc">Lowest Kilometres</option>
              </select>

              {/* Clear Filters */}
              <button
                type="button"
                className="cars-clear-filters"
                onClick={() => {
                  setSearch("");
                  setFuelType("");
                  setTransmission("");
                  setMinPrice(0);
                  setMaxPrice(5000000);
                  setSort("");
                }}
              >
                Clear Filters
              </button>

              {/* Price Range Slider */}
              <PriceRangeSlider
                min={0}
                max={5000000}
                step={50000}
                minValue={minPrice}
                maxValue={maxPrice}
                onMinChange={setMinPrice}
                onMaxChange={setMaxPrice}
              />
            </div>

            {/* Car Inventory */}
            {loading ? (
              <p className="cars-message">Loading cars...</p>
            ) : error ? (
              <p className="cars-message cars-error">{error}</p>
            ) : cars.length === 0 ? (
              <p className="cars-message">
                No cars match your search or selected filters. Try adjusting
                your filters or clear them to see all cars.
              </p>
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
          </div>
          {totalPages > 1 && (
            <div className="cars-pagination">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                Next
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Cars;
