import { useEffect, useRef, useState } from "react";

import { deleteCarImage, uploadCarImages } from "../../services/carService";
import "./CarImageManager.css";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_IMAGES_PER_CAR = 10;

function CarImageManager({ carId, images = [], onImagesChange }) {
  const fileInputRef = useRef(null);
  const queuedRef = useRef([]);

  const [queuedItems, setQueuedItems] = useState([]);
  const [validationErrors, setValidationErrors] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [deletingImageId, setDeletingImageId] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    queuedRef.current = queuedItems;
  }, [queuedItems]);

  useEffect(() => {
    return () => {
      queuedRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  const remainingSlots = Math.max(
    0,
    MAX_IMAGES_PER_CAR - images.length - queuedItems.length,
  );

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    setErrorMessage("");
    setStatusMessage("");

    const errors = [];
    const nextQueued = [];
    let availableSlots = remainingSlots;

    for (const file of selectedFiles) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        errors.push(
          `${file.name}: Only JPG, PNG, and WebP images are allowed.`,
        );
        continue;
      }

      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        errors.push(`${file.name}: File exceeds the 5MB maximum size.`);
        continue;
      }

      if (availableSlots <= 0) {
        errors.push(
          `${file.name}: Maximum ${MAX_IMAGES_PER_CAR} images allowed per vehicle.`,
        );
        continue;
      }

      availableSlots -= 1;
      nextQueued.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setValidationErrors(errors);

    if (nextQueued.length > 0) {
      setQueuedItems((prev) => [...prev, ...nextQueued]);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemoveQueued = (itemId) => {
    setQueuedItems((prev) => {
      const target = prev.find((item) => item.id === itemId);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== itemId);
    });
  };

  const handleUpload = async () => {
    if (queuedItems.length === 0 || uploading) return;

    try {
      setUploading(true);
      setUploadProgress(0);
      setErrorMessage("");
      setStatusMessage("");
      setValidationErrors([]);

      const formData = new FormData();
      queuedItems.forEach((item) => {
        formData.append("images", item.file);
      });

      const response = await uploadCarImages(
        carId,
        formData,
        setUploadProgress,
      );

      if (response?.data && onImagesChange) {
        onImagesChange(response.data);
      }

      queuedItems.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      setQueuedItems([]);
      setUploadProgress(100);
      setStatusMessage("Images uploaded and saved successfully.");
    } catch (err) {
      setErrorMessage(
        err?.response?.data?.message ||
          "Failed to upload images. Please try again.",
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteSavedImage = async (image) => {
    if (!image?._id || deletingImageId) return;

    try {
      setDeletingImageId(image._id);
      setErrorMessage("");
      setStatusMessage("");

      const response = await deleteCarImage(carId, image._id);
      if (response?.data && onImagesChange) {
        onImagesChange(response.data);
      }
      setStatusMessage("Image removed from Cloudinary and inventory.");
    } catch (err) {
      setErrorMessage(
        err?.response?.data?.message ||
          "Failed to delete image. Please try again.",
      );
    } finally {
      setDeletingImageId("");
    }
  };

  return (
    <section className="admin-image-manager" aria-label="Vehicle photos">
      <div className="admin-image-manager-header">
        <div>
          <span className="admin-section-eyebrow">MEDIA GALLERY</span>
          <h2>Vehicle Photos</h2>
          <p>
            JPG, PNG, or WebP up to 5MB each ({images.length} /{" "}
            {MAX_IMAGES_PER_CAR} uploaded).
          </p>
        </div>

        <label
          className={`admin-image-select-btn ${
            remainingSlots === 0 || uploading ? "disabled" : ""
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            multiple
            disabled={remainingSlots === 0 || uploading}
            onChange={handleFileChange}
          />
          Select Images
        </label>
      </div>

      {validationErrors.length > 0 && (
        <div className="admin-image-alert" role="alert">
          <ul>
            {validationErrors.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      {errorMessage && (
        <div className="admin-image-alert" role="alert">
          <p>{errorMessage}</p>
        </div>
      )}

      {statusMessage && (
        <div className="admin-image-success" role="status">
          <p>{statusMessage}</p>
        </div>
      )}

      {queuedItems.length > 0 && (
        <div className="admin-image-queue">
          <div className="admin-image-queue-header">
            <h3>Ready to Upload ({queuedItems.length})</h3>
            <button
              type="button"
              className="admin-image-upload-btn"
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading
                ? `Uploading... ${uploadProgress}%`
                : `Upload ${queuedItems.length} Photo${
                    queuedItems.length > 1 ? "s" : ""
                  }`}
            </button>
          </div>

          {uploading && (
            <div
              className="admin-upload-progress"
              role="progressbar"
              aria-valuenow={uploadProgress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="admin-upload-progress-bar"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}

          <div className="admin-image-grid">
            {queuedItems.map((item) => (
              <article key={item.id} className="admin-image-card queued">
                <img
                  src={item.previewUrl}
                  alt={`Preview of ${item.file.name}`}
                />
                <div className="admin-image-card-meta">
                  <span title={item.file.name}>{item.file.name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveQueued(item.id)}
                    disabled={uploading}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="admin-saved-images">
        <h3>Uploaded Photos ({images.length})</h3>

        {images.length === 0 ? (
          <p className="admin-no-images">
            No photos uploaded yet. Select images above to add them to this
            vehicle.
          </p>
        ) : (
          <div className="admin-image-grid">
            {images.map((image, index) => {
              const isDeleting = deletingImageId === image._id;

              return (
                <article
                  key={image._id || image.publicId || index}
                  className="admin-image-card"
                >
                  <img
                    src={image.url}
                    alt={`Vehicle photo ${index + 1}`}
                    loading="lazy"
                  />
                  <div className="admin-image-card-meta">
                    <span title={image.publicId || image.url}>
                      {image.publicId
                        ? image.publicId.split("/").pop()
                        : `Photo ${index + 1}`}
                    </span>
                    <button
                      type="button"
                      className="admin-image-delete-btn"
                      onClick={() => handleDeleteSavedImage(image)}
                      disabled={Boolean(deletingImageId) || uploading}
                    >
                      {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default CarImageManager;
