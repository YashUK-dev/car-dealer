import api from "./api";

// Fetch cars with optional search, filters and pagination
export const getCars = async (params = {}) => {
  const response = await api.get("/cars", {
    params,
  });

  return response.data;
};

// Fetch a single car using its ID
export const getCarById = async (id) => {
  const response = await api.get(`/cars/${id}`);

  return response.data;
};

// Fetch inventory counts by status (admin only)
export const getCarStats = async () => {
  const response = await api.get("/cars/stats");

  return response.data;
};

// Create a new car (admin only)
export const createCar = async (payload) => {
  const response = await api.post("/cars", payload);

  return response.data;
};

// Update an existing car (admin only)
export const updateCar = async (id, payload) => {
  const response = await api.patch(`/cars/${id}`, payload);

  return response.data;
};

// Delete a car by ID (admin only)
export const deleteCar = async (id) => {
  const response = await api.delete(`/cars/${id}`);

  return response.data;
};

// Upload one or more car images to Cloudinary and save to MongoDB (admin only)
export const uploadCarImages = async (id, formData, onUploadProgress) => {
  const response = await api.post(`/cars/${id}/images`, formData, {
    onUploadProgress: (event) => {
      if (!onUploadProgress || !event.total) return;
      const percent = Math.round((event.loaded * 100) / event.total);
      onUploadProgress(percent);
    },
  });

  return response.data;
};

// Delete an individual car image from Cloudinary and MongoDB (admin only)
export const deleteCarImage = async (id, imageId) => {
  const response = await api.delete(`/cars/${id}/images/${imageId}`);

  return response.data;
};
