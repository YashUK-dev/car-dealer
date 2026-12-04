import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Car from "../models/Car.js";

dotenv.config();

const sampleCars = [
  {
    brand: "Kia",
    model: "Seltos",
    variant: "HTK+",
    year: 2022,
    price: 1150000,
    kmsDriven: 28000,
    fuelType: "Petrol",
    transmission: "Manual",
    ownership: 1,
    location: "Belagavi",
    description:
      "Well maintained Kia Seltos with spacious interiors and modern features.",
    isFeatured: true,
  },
  {
    brand: "Mahindra",
    model: "XUV700",
    variant: "AX5",
    year: 2023,
    price: 1600000,
    kmsDriven: 22000,
    fuelType: "Diesel",
    transmission: "Manual",
    ownership: 1,
    location: "Hubballi",
    description:
      "Powerful and spacious SUV with excellent comfort and safety features.",
    isFeatured: true,
  },
  {
    brand: "Hyundai",
    model: "i20",
    variant: "Sportz",
    year: 2021,
    price: 700000,
    kmsDriven: 35000,
    fuelType: "Petrol",
    transmission: "Manual",
    ownership: 1,
    location: "Dharwad",
    description:
      "Well maintained premium hatchback with comfortable interiors.",
    isFeatured: false,
  },
  {
    brand: "Honda",
    model: "City",
    variant: "VX",
    year: 2022,
    price: 1100000,
    kmsDriven: 26000,
    fuelType: "Petrol",
    transmission: "Automatic",
    ownership: 1,
    location: "Belagavi",
    description:
      "Elegant Honda City sedan with a comfortable cabin and smooth automatic transmission.",
    isFeatured: true,
  },
  {
    brand: "Toyota",
    model: "Fortuner",
    variant: "4x2 AT",
    year: 2021,
    price: 3000000,
    kmsDriven: 45000,
    fuelType: "Diesel",
    transmission: "Automatic",
    ownership: 1,
    location: "Hubballi",
    description:
      "Well maintained Toyota Fortuner with a powerful diesel engine and premium comfort.",
    isFeatured: false,
  },
  {
    brand: "Volkswagen",
    model: "Virtus",
    variant: "Highline",
    year: 2023,
    price: 1200000,
    kmsDriven: 18000,
    fuelType: "Petrol",
    transmission: "Automatic",
    ownership: 1,
    location: "Belagavi",
    description:
      "Stylish sedan with excellent driving dynamics and a refined interior.",
    isFeatured: false,
  },
  {
    brand: "Maruti Suzuki",
    model: "Baleno",
    variant: "Zeta",
    year: 2022,
    price: 700000,
    kmsDriven: 30000,
    fuelType: "Petrol",
    transmission: "Manual",
    ownership: 1,
    location: "Dharwad",
    description:
      "Fuel efficient premium hatchback with spacious interiors and good maintenance history.",
    isFeatured: false,
  },
];

const seedCars = async () => {
  try {
    await connectDB();

    const existingCars = await Car.countDocuments();

    console.log(`Current cars in database: ${existingCars}`);

    if (existingCars !== 3) {
      throw new Error(
        "Expected exactly 3 existing cars. Seeding cancelled to prevent duplicates.",
      );
    }

    const insertedCars = await Car.insertMany(sampleCars);

    console.log(`${insertedCars.length} cars inserted successfully.`);

    const totalCars = await Car.countDocuments();

    console.log(`Total cars in database: ${totalCars}`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await import("mongoose").then(({ default: mongoose }) =>
      mongoose.disconnect(),
    );
  }
};

seedCars();
