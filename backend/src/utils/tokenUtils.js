import jwt from "jsonwebtoken";

// Generate an authentication token for the admin
export const generateToken = (adminId) => {
  return jwt.sign({ id: adminId }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// Verify an authentication token
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
