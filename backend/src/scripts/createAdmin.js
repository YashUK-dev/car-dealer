import "dotenv/config";

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";
import { hashPassword } from "../utils/passwordUtils.js";

const createAdmin = async () => {
  try {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    // Check environment variables
    if (!email || !password) {
      throw new Error(
        "Please provide ADMIN_EMAIL and ADMIN_PASSWORD in your .env file",
      );
    }

    if (password.length < 12) {
      throw new Error("Admin password must contain at least 8 characters");
    }

    // Connect to MongoDB
    await connectDB();

    // Ensure only one admin account exists
    const existingAdmin = await Admin.findOne();

    if (existingAdmin) {
      if (existingAdmin.email === email) {
        console.log("Admin account already exists. No changes made.");
      } else {
        console.log(
          "Another admin account already exists. Only one admin is allowed.",
        );
      }

      return;
    }

    // Hash password before saving
    const hashedPassword = await hashPassword(password);

    // Create admin account
    await Admin.create({
      email,
      password: hashedPassword,
    });

    console.log("Admin account created successfully!");
    console.log(`Admin email: ${email}`);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
