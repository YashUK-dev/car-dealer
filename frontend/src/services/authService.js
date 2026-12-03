import api from "./api";

export const loginAdminRequest = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const logoutAdminRequest = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

export const getCurrentAdminRequest = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};
