import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorMiddleware from "./middleware/errorMiddleware.js";
import carRoutes from "./routes/carRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middleware configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Health check route
app.get("/", (req, res) => {
  console.log("Hello World");
  res.send("Server Started");
});

// API routes
app.use("/api/cars", carRoutes);
app.use("/api/auth", authRoutes);

// Error handling middleware (always last)
app.use(errorMiddleware);

export default app;
