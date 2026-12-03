import api from "./api";

// Fetch cars with optional search, filters and pagination
export const getCars = async (params = {}) => {
  const response = await api.get("/cars", {
    params,
  });

  return response.data;
};
