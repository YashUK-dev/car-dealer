import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getCars } from "../services/carService";
import { getCarStatusMeta } from "../utils/carFormatters";
import "./AdminCars.css";

const PAGE_LIMIT = 6;

function AdminCars() {
  const [cars, setCars] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCars, setTotalCars] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let active = true;

    const params = {
      page: currentPage,
      limit: PAGE_LIMIT,
    };

    if (searchQuery) {
      params.search = searchQuery;
    }

    getCars(params)
      .then((response) => {
        if (!active) return;
        setCars(response?.data || []);
        setTotalPages(Math.max(1, response?.totalPages || 1));
        setTotalCars(response?.totalCars || 0);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err?.response?.data?.message ||
            "Unable to load inventory. Please try again.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [currentPage, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
    setCurrentPage(1);
    setLoading(true);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
    setCurrentPage(1);
    setLoading(true);
  };

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    setLoading(true);
  };

  return (
    <section className="admin-cars">
      <div className="admin-cars-header">
        <div>
          <span className="admin-section-eyebrow">CATALOG</span>
          <h1>Vehicle Inventory</h1>
          <p>
            Read-only listing of dealership vehicles ({totalCars} total).
          </p>
        </div>

        <div className="admin-cars-controls">
          <div className="admin-cars-search">
            <label htmlFor="admin-cars-search-input" className="sr-only">
              Search inventory by brand or model
            </label>
            <input
              id="admin-cars-search-input"
              type="search"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search brand or model..."
            />
            {searchInput && (
              <button
                type="button"
                className="admin-search-clear"
                onClick={handleClearSearch}
              >
                Clear
              </button>
            )}
          </div>

          <Link to="/admin/cars/new" className="admin-add-car-link">
            + Add Vehicle
          </Link>
        </div>
      </div>

      {error ? (
        <div className="admin-panel-error" role="alert">
          {error}
        </div>
      ) : loading ? (
        <div className="admin-panel-message">
          <p>Loading inventory...</p>
        </div>
      ) : cars.length === 0 ? (
        <div className="admin-panel-message">
          <p>
            {searchQuery
              ? `No vehicles matched "${searchQuery}".`
              : "No vehicles found in inventory."}
          </p>
        </div>
      ) : (
        <>
          <div className="admin-table-wrapper">
            <table className="admin-cars-table">
              <thead>
                <tr>
                  <th>Thumbnail</th>
                  <th>Vehicle</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => {
                  const thumb = (car.images || []).find((img) => img?.url);
                  const statusMeta = getCarStatusMeta(car.status);
                  const vehicleName = `${car.year} ${car.brand} ${car.model}`;

                  return (
                    <tr key={car._id}>
                      <td>
                        <div className="admin-car-thumb">
                          {thumb ? (
                            <img
                              src={thumb.url}
                              alt={vehicleName}
                              loading="lazy"
                            />
                          ) : (
                            <span
                              className="admin-car-thumb-placeholder"
                              aria-label="No image available"
                            >
                              ◇
                            </span>
                          )}
                        </div>
                      </td>

                      <td>
                        <div className="admin-car-name">
                          <strong>{vehicleName}</strong>
                          <span>{car.variant || "Standard Variant"}</span>
                        </div>
                      </td>

                      <td className="admin-car-price">
                        ₹{car.price?.toLocaleString("en-IN")}
                      </td>

                      <td>
                        <span
                          className={`admin-status-badge status-${statusMeta.modifier}`}
                        >
                          {statusMeta.label}
                        </span>
                      </td>

                      <td>
                        {car.isFeatured ? (
                          <span className="admin-featured-pill">Featured</span>
                        ) : (
                          <span className="admin-standard-pill">—</span>
                        )}
                      </td>

                      <td>
                        <Link
                          to={`/admin/cars/${car._id}/edit`}
                          className="admin-row-edit-link"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="admin-pagination">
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
        </>
      )}
    </section>
  );
}

export default AdminCars;
