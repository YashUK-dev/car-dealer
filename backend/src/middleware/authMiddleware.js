import Admin from "../models/Admin.js";
import asyncHandler from "../utils/asyncHandler.js";
import { verifyToken } from "../utils/tokenUtils.js";

export const protectAdmin = asyncHandler(async (req, res, next) => {
  // Read JWT from the HTTP-only cookie
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please log in.",
    });
  }

  // Verify JWT
  const decoded = verifyToken(token);

  // Confirm that the admin still exists
  const admin = await Admin.findById(decoded.id);

  if (!admin) {
    return res.status(401).json({
      success: false,
      message: "Admin account not found. Please log in again.",
    });
  }

  // Attach admin information to the request
  req.admin = {
    id: admin._id,
    email: admin.email,
  };

  next();
});
