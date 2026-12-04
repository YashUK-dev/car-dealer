import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import CarForm from "../components/admin/CarForm";
import CarImageManager from "../components/admin/CarImageManager";
import { createCar, getCarById, updateCar } from "../services/carService";
import "./AdminCarFormPage.css";

function AdminCarFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const location = useLocation();

  const [carState, setCarState] = useState({
    carId: null,
    car: null,
    loadError: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [serverErrors, setServerErrors] = useState([]);
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || "",
  );

  const loading = isEditMode && carState.carId !== id;
  const car = isEditMode && carState.carId === id ? carState.car : null;
  const loadError =
    isEditMode && carState.carId === id ? carState.loadError : "";

  useEffect(() => {
    if (!isEditMode) return;

    let active = true;

    getCarById(id)
      .then((response) => {
        if (!active) return;
        if (!response?.data) {
          setCarState({
            carId: id,
            car: null,
            loadError: "Vehicle not found.",
          });
          return;
        }
        setCarState({ carId: id, car: response.data, loadError: "" });
      })
      .catch((err) => {
        if (!active) return;
        const status = err?.response?.status;
        if (status === 400 || status === 404) {
          setCarState({
            carId: id,
            car: null,
            loadError: "Vehicle not found or invalid vehicle ID.",
          });
        } else {
          setCarState({
            carId: id,
            car: null,
            loadError:
              err?.response?.data?.message ||
              "Unable to load vehicle details.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, isEditMode]);

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true);
      setServerError("");
      setServerErrors([]);
      setSuccessMessage("");

      if (isEditMode) {
        const response = await updateCar(id, payload);
        setCarState({
          carId: id,
          car: response?.data || car,
          loadError: "",
        });
        setSuccessMessage("Vehicle details updated successfully.");
      } else {
        const response = await createCar(payload);
        const createdId = response?.data?._id;
        if (createdId) {
          navigate(`/admin/cars/${createdId}/edit`, {
            replace: true,
            state: {
              successMessage:
                "Vehicle created successfully. You can continue editing or return to inventory.",
            },
          });
        } else {
          navigate("/admin/cars", { replace: true });
        }
      }
    } catch (err) {
      const apiData = err?.response?.data;
      setServerError(
        apiData?.message || "Unable to save vehicle. Please try again.",
      );
      setServerErrors(Array.isArray(apiData?.errors) ? apiData.errors : []);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="admin-car-form-page">
      <div className="admin-form-page-top">
        <Link to="/admin/cars" className="admin-back-link">
          ← Back to Inventory
        </Link>

        <span className="admin-section-eyebrow">
          {isEditMode ? "EDIT VEHICLE" : "NEW VEHICLE"}
        </span>
        <h1>{isEditMode ? "Update Vehicle Details" : "Add New Vehicle"}</h1>
        <p>
          {isEditMode
            ? "Modify specifications, pricing, availability, or featured status."
            : "Enter vehicle details matching the dealership catalog schema."}
        </p>
      </div>

      {successMessage && (
        <div className="admin-form-success" role="status">
          {successMessage}
        </div>
      )}

      {loading ? (
        <div className="admin-panel-message">
          <p>Loading vehicle details...</p>
        </div>
      ) : loadError ? (
        <div className="admin-panel-error" role="alert">
          <p>{loadError}</p>
          <Link to="/admin/cars" className="admin-error-back-link">
            Return to Inventory
          </Link>
        </div>
      ) : (
        <>
          <CarForm
            key={car?._id || "new"}
            initialCar={car}
            onSubmit={handleSubmit}
            submitLabel={isEditMode ? "Save Changes" : "Create Vehicle"}
            submitting={submitting}
            serverError={serverError}
            serverErrors={serverErrors}
          />

          {isEditMode && car ? (
            <CarImageManager
              carId={car._id}
              images={car.images || []}
              onImagesChange={(updatedCar) =>
                setCarState({
                  carId: id,
                  car: updatedCar,
                  loadError: "",
                })
              }
            />
          ) : (
            <p className="admin-create-photo-hint">
              Save the vehicle details first to upload and manage photos.
            </p>
          )}
        </>
      )}
    </section>
  );
}

export default AdminCarFormPage;
