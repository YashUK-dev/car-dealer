import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { deleteCar, getCars, updateCar } from "../services/carService";
import { getCarStatusMeta } from "../utils/carFormatters";
import { CAR_STATUSES } from "../utils/carValidation";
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
  const [actionError, setActionError] = useState("");
  const [updatingIds, setUpdatingIds] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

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

  const setRowBusy = (carId, busy) => {
    setUpdatingIds((prev) => {
      if (busy) return { ...prev, [carId]: true };
      const next = { ...prev };
      delete next[carId];
      return next;
    });
  };

  const handleInlineUpdate = async (carId, payload, fallbackMessage) => {
    setActionError("");
    setRowBusy(carId, true);

    try {
      const response = await updateCar(carId, payload);
      const updatedCar = response?.data;

      setCars((prev) =>
        prev.map((item) =>
          item._id === carId ? updatedCar || { ...item, ...payload } : item,
        ),
      );
    } catch (err) {
      setActionError(err?.response?.data?.message || fallbackMessage);
    } finally {
      setRowBusy(carId, false);
    }
  };

  const openDeleteModal = (car) => {
    setDeleteError("");
    setDeleteTarget(car);
  };

  const closeDeleteModal = () => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);
      setDeleteError("");
      setActionError("");

      await deleteCar(deleteTarget._id);

      const remainingOnPage = cars.filter(
        (item) => item._id !== deleteTarget._id,
      );
      const nextTotal = Math.max(0, totalCars - 1);

      setCars(remainingOnPage);
      setTotalCars(nextTotal);
      setTotalPages(Math.max(1, Math.ceil(nextTotal / PAGE_LIMIT)));
      setDeleteTarget(null);

      if (remainingOnPage.length === 0 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
        setLoading(true);
      }
    } catch (err) {
      setDeleteError(
        err?.response?.data?.message ||
          "Unable to delete vehicle. Please try again.",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="admin-cars">
      <div className="admin-cars-header">
        <div>
          <span className="admin-section-eyebrow">CATALOG</span>
          <h1>Vehicle Inventory</h1>
          <p>
            Manage dealership vehicles ({totalCars} total).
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

      {actionError && (
        <div className="admin-action-error" role="alert">
          <span>{actionError}</span>
          <button
            type="button"
            className="admin-error-dismiss"
            onClick={() => setActionError("")}
            aria-label="Dismiss error"
          >
            ✕
          </button>
        </div>
      )}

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
                  const isBusy = Boolean(updatingIds[car._id]);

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
                        <select
                          aria-label={`Availability status for ${vehicleName}`}
                          className={`admin-status-select status-${statusMeta.modifier}`}
                          value={car.status || "AVAILABLE"}
                          disabled={isBusy}
                          onChange={(e) =>
                            handleInlineUpdate(
                              car._id,
                              { status: e.target.value },
                              `Failed to update status for ${vehicleName}.`,
                            )
                          }
                        >
                          {CAR_STATUSES.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <button
                          type="button"
                          aria-pressed={Boolean(car.isFeatured)}
                          disabled={isBusy}
                          className={`admin-featured-toggle ${
                            car.isFeatured ? "active" : ""
                          }`}
                          onClick={() =>
                            handleInlineUpdate(
                              car._id,
                              { isFeatured: !car.isFeatured },
                              `Failed to update featured status for ${vehicleName}.`,
                            )
                          }
                        >
                          {car.isFeatured ? "Featured" : "Standard"}
                        </button>
                      </td>

                      <td>
                        <div className="admin-row-actions">
                          <Link
                            to={`/admin/cars/${car._id}/edit`}
                            className="admin-row-edit-link"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            className="admin-row-delete-btn"
                            disabled={isBusy}
                            onClick={() => openDeleteModal(car)}
                          >
                            Delete
                          </button>
                        </div>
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

      {deleteTarget && (
        <div
          className="admin-modal-backdrop"
          role="presentation"
          onClick={closeDeleteModal}
        >
          <div
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="admin-section-eyebrow">CONFIRM DELETION</span>
            <h2 id="delete-modal-title">
              Delete {deleteTarget.year} {deleteTarget.brand}{" "}
              {deleteTarget.model}?
            </h2>
            <p>
              This permanently removes the vehicle listing from the dealership
              inventory. This action cannot be undone.
            </p>

            {deleteError && (
              <div className="admin-modal-error" role="alert">
                {deleteError}
              </div>
            )}

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-modal-cancel"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="admin-modal-confirm"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Vehicle"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminCars;
