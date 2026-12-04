export const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
export const TRANSMISSIONS = ["Manual", "Automatic"];
export const CAR_STATUSES = [
  { value: "AVAILABLE", label: "Available" },
  { value: "RESERVED", label: "Reserved" },
  { value: "SOLD", label: "Sold" },
];

export const MIN_CAR_YEAR = 1900;
export const MAX_CAR_YEAR = new Date().getFullYear();

export const getInitialCarFormValues = (car = null) => ({
  brand: car?.brand ?? "",
  model: car?.model ?? "",
  variant: car?.variant ?? "",
  year: car?.year !== undefined && car?.year !== null ? String(car.year) : "",
  price:
    car?.price !== undefined && car?.price !== null ? String(car.price) : "",
  kmsDriven:
    car?.kmsDriven !== undefined && car?.kmsDriven !== null
      ? String(car.kmsDriven)
      : "",
  fuelType: car?.fuelType ?? "Petrol",
  transmission: car?.transmission ?? "Manual",
  ownership:
    car?.ownership !== undefined && car?.ownership !== null
      ? String(car.ownership)
      : "1",
  location: car?.location ?? "",
  status: car?.status ?? "AVAILABLE",
  isFeatured: Boolean(car?.isFeatured),
  description: car?.description ?? "",
});

/**
 * Validate car form fields against backend Car schema and carValidator rules.
 */
export const validateCarForm = (values) => {
  const errors = {};

  if (!values.brand.trim()) {
    errors.brand = "Brand is required.";
  }

  if (!values.model.trim()) {
    errors.model = "Model is required.";
  }

  const yearNum = Number(values.year);
  if (
    values.year === "" ||
    !Number.isInteger(yearNum) ||
    yearNum < MIN_CAR_YEAR ||
    yearNum > MAX_CAR_YEAR
  ) {
    errors.year = `Year must be an integer between ${MIN_CAR_YEAR} and ${MAX_CAR_YEAR}.`;
  }

  const priceNum = Number(values.price);
  if (values.price === "" || !Number.isFinite(priceNum) || priceNum <= 0) {
    errors.price = "Price must be a positive number.";
  }

  const kmsNum = Number(values.kmsDriven);
  if (values.kmsDriven === "" || !Number.isFinite(kmsNum) || kmsNum < 0) {
    errors.kmsDriven = "Kilometres driven must be 0 or greater.";
  }

  if (!FUEL_TYPES.includes(values.fuelType)) {
    errors.fuelType = "Select a valid fuel type.";
  }

  if (!TRANSMISSIONS.includes(values.transmission)) {
    errors.transmission = "Select a valid transmission.";
  }

  const ownershipNum = Number(values.ownership);
  if (
    values.ownership === "" ||
    !Number.isInteger(ownershipNum) ||
    ownershipNum < 1 ||
    ownershipNum > 5
  ) {
    errors.ownership = "Ownership must be an integer between 1 and 5.";
  }

  if (!values.location.trim()) {
    errors.location = "Location is required.";
  }

  const validStatuses = CAR_STATUSES.map((item) => item.value);
  if (!validStatuses.includes(values.status)) {
    errors.status = "Select a valid availability status.";
  }

  return errors;
};

/**
 * Build a sanitized API payload matching backend carValidator requirements.
 * Empty optional strings (variant, description) are omitted in create mode
 * or only sent when non-empty because backend rejects empty strings.
 */
export const buildCarPayload = (values) => {
  const payload = {
    brand: values.brand.trim(),
    model: values.model.trim(),
    year: Number(values.year),
    price: Number(values.price),
    kmsDriven: Number(values.kmsDriven),
    fuelType: values.fuelType,
    transmission: values.transmission,
    ownership: Number(values.ownership),
    location: values.location.trim(),
    status: values.status,
    isFeatured: Boolean(values.isFeatured),
  };

  if (values.variant.trim()) {
    payload.variant = values.variant.trim();
  }

  if (values.description.trim()) {
    payload.description = values.description.trim();
  }

  return payload;
};
