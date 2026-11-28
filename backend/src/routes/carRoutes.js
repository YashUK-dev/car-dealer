import express from "express";

import { validateCar } from "../validators/carValidator.js";
import { validateCarQuery } from "../validators/carQueryValidator.js";

import { uploadCarImages } from "../middleware/uploadMiddleware.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

import {
  createCar,
  getCars,
  getCarById,
  updateCar,
  deleteCar,
  addCarImages,
  deleteCarImage,
} from "../controllers/carController.js";

const router = express.Router();

// Public routes
router.get("/", validateCarQuery, getCars);
router.get("/:id", getCarById);

// Protected admin routes
router.post("/", protectAdmin, validateCar, createCar);
router.post("/:id/images", protectAdmin, uploadCarImages, addCarImages);
router.delete("/:id/images/:imageId", protectAdmin, deleteCarImage);
router.patch("/:id", protectAdmin, validateCar, updateCar);
router.delete("/:id", protectAdmin, deleteCar);

export default router;
