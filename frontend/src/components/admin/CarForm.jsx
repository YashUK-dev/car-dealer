import { useState } from "react";
import { Link } from "react-router-dom";

import {
  buildCarPayload,
  CAR_STATUSES,
  FUEL_TYPES,
  getInitialCarFormValues,
  MAX_CAR_YEAR,
  MIN_CAR_YEAR,
  TRANSMISSIONS,
  validateCarForm,
} from "../../utils/carValidation";
import "./CarForm.css";

function CarForm({
  initialCar = null,
  onSubmit,
  submitLabel,
  submitting = false,
  serverError = "",
  serverErrors = [],
  cancelTo = "/admin/cars",
}) {
  const [values, setValues] = useState(() =>
    getInitialCarFormValues(initialCar),
  );
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setValues((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateCarForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    await onSubmit(buildCarPayload(values));
  };

  return (
    <form className="admin-car-form" onSubmit={handleSubmit} noValidate>
      {(serverError || serverErrors.length > 0) && (
        <div className="admin-form-alert" role="alert">
          {serverError && <p className="admin-form-alert-title">{serverError}</p>}
          {serverErrors.length > 0 && (
            <ul>
              {serverErrors.map((errMsg, idx) => (
                <li key={idx}>{errMsg}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="admin-car-form-grid">
        <div className="admin-car-field">
          <label htmlFor="car-brand">Brand *</label>
          <input
            id="car-brand"
            name="brand"
            type="text"
            value={values.brand}
            onChange={handleChange}
            placeholder="e.g. Hyundai"
            aria-invalid={Boolean(fieldErrors.brand)}
          />
          {fieldErrors.brand && (
            <span className="admin-field-error">{fieldErrors.brand}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-model">Model *</label>
          <input
            id="car-model"
            name="model"
            type="text"
            value={values.model}
            onChange={handleChange}
            placeholder="e.g. Creta"
            aria-invalid={Boolean(fieldErrors.model)}
          />
          {fieldErrors.model && (
            <span className="admin-field-error">{fieldErrors.model}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-variant">Variant</label>
          <input
            id="car-variant"
            name="variant"
            type="text"
            value={values.variant}
            onChange={handleChange}
            placeholder="e.g. SX(O)"
          />
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-year">Year *</label>
          <input
            id="car-year"
            name="year"
            type="number"
            min={MIN_CAR_YEAR}
            max={MAX_CAR_YEAR}
            value={values.year}
            onChange={handleChange}
            placeholder="e.g. 2023"
            aria-invalid={Boolean(fieldErrors.year)}
          />
          {fieldErrors.year && (
            <span className="admin-field-error">{fieldErrors.year}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-price">Price (INR) *</label>
          <input
            id="car-price"
            name="price"
            type="number"
            min="1"
            value={values.price}
            onChange={handleChange}
            placeholder="e.g. 1250000"
            aria-invalid={Boolean(fieldErrors.price)}
          />
          {fieldErrors.price && (
            <span className="admin-field-error">{fieldErrors.price}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-kms">Kilometres Driven *</label>
          <input
            id="car-kms"
            name="kmsDriven"
            type="number"
            min="0"
            value={values.kmsDriven}
            onChange={handleChange}
            placeholder="e.g. 25000"
            aria-invalid={Boolean(fieldErrors.kmsDriven)}
          />
          {fieldErrors.kmsDriven && (
            <span className="admin-field-error">{fieldErrors.kmsDriven}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-fuel">Fuel Type *</label>
          <select
            id="car-fuel"
            name="fuelType"
            value={values.fuelType}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.fuelType)}
          >
            {FUEL_TYPES.map((fuel) => (
              <option key={fuel} value={fuel}>
                {fuel}
              </option>
            ))}
          </select>
          {fieldErrors.fuelType && (
            <span className="admin-field-error">{fieldErrors.fuelType}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-transmission">Transmission *</label>
          <select
            id="car-transmission"
            name="transmission"
            value={values.transmission}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.transmission)}
          >
            {TRANSMISSIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {fieldErrors.transmission && (
            <span className="admin-field-error">
              {fieldErrors.transmission}
            </span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-ownership">Ownership (1-5) *</label>
          <input
            id="car-ownership"
            name="ownership"
            type="number"
            min="1"
            max="5"
            value={values.ownership}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.ownership)}
          />
          {fieldErrors.ownership && (
            <span className="admin-field-error">{fieldErrors.ownership}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-location">Location *</label>
          <input
            id="car-location"
            name="location"
            type="text"
            value={values.location}
            onChange={handleChange}
            placeholder="e.g. Belagavi"
            aria-invalid={Boolean(fieldErrors.location)}
          />
          {fieldErrors.location && (
            <span className="admin-field-error">{fieldErrors.location}</span>
          )}
        </div>

        <div className="admin-car-field">
          <label htmlFor="car-status">Availability Status *</label>
          <select
            id="car-status"
            name="status"
            value={values.status}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.status)}
          >
            {CAR_STATUSES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          {fieldErrors.status && (
            <span className="admin-field-error">{fieldErrors.status}</span>
          )}
        </div>

        <div className="admin-car-field admin-car-checkbox-field">
          <label className="admin-checkbox-label" htmlFor="car-featured">
            <input
              id="car-featured"
              name="isFeatured"
              type="checkbox"
              checked={values.isFeatured}
              onChange={handleChange}
            />
            <span>Feature this vehicle on the homepage</span>
          </label>
        </div>

        <div className="admin-car-field admin-car-field-full">
          <label htmlFor="car-description">Description</label>
          <textarea
            id="car-description"
            name="description"
            rows="4"
            value={values.description}
            onChange={handleChange}
            placeholder="Condition, service history, highlights..."
          />
        </div>
      </div>

      <div className="admin-car-form-actions">
        <Link to={cancelTo} className="admin-form-cancel">
          Cancel
        </Link>

        <button
          type="submit"
          className="admin-form-submit"
          disabled={submitting}
        >
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default CarForm;
