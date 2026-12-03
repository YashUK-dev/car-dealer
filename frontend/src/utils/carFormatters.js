const STATUS_META = {
  AVAILABLE: { label: "Available", modifier: "available" },
  RESERVED: { label: "Reserved", modifier: "reserved" },
  SOLD: { label: "Sold", modifier: "sold" },
};

/**
 * Normalize a vehicle availability status into a display label and CSS modifier.
 */
export const getCarStatusMeta = (status) => {
  const normalized =
    typeof status === "string" ? status.toUpperCase() : "AVAILABLE";
  return STATUS_META[normalized] || STATUS_META.AVAILABLE;
};

/**
 * Format numeric ownership count as an ordinal label (e.g. 1 -> "1st Owner").
 */
export const formatOwnership = (ownership) => {
  const count = Number(ownership);
  if (!Number.isFinite(count) || count <= 0) return "Unavailable";

  const mod100 = count % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${count}th Owner`;

  const suffixes = { 1: "st", 2: "nd", 3: "rd" };
  return `${count}${suffixes[count % 10] || "th"} Owner`;
};
