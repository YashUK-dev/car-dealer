import Admin from "../models/Admin.js";
import asyncHandler from "../utils/asyncHandler.js";
import { comparePassword } from "../utils/passwordUtils.js";
import { generateToken } from "../utils/tokenUtils.js";

// Cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
  maxAge: 24 * 60 * 60 * 1000,
};

// Cookie options used when logging out
const clearCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};

// Admin login
export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check required fields
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  // Find admin by email and explicitly include password hash
  const admin = await Admin.findOne({
    email: email.trim().toLowerCase(),
  }).select("+password");

  // Check credentials
  if (!admin || !(await comparePassword(password, admin.password))) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  // Generate JWT
  const token = generateToken(admin._id.toString());

  // Store token in an HTTP-only cookie
  res.cookie("token", token, cookieOptions);

  res.status(200).json({
    success: true,
    message: "Admin logged in successfully",
    data: {
      id: admin._id,
      email: admin.email,
    },
  });
});

// Admin logout
export const logoutAdmin = asyncHandler(async (req, res) => {
  res.clearCookie("token", clearCookieOptions);

  res.status(200).json({
    success: true,
    message: "Admin logged out successfully",
  });
});

// Get currently authenticated admin
export const getCurrentAdmin = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      id: req.admin.id,
      email: req.admin.email,
    },
  });
});
