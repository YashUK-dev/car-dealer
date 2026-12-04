const STATUS_META = {
  AVAILABLE: { label: "Available", modifier: "available" },
  RESERVED: { label: "Reserved", modifier: "reserved" },
  SOLD: { label: "Sold", modifier: "sold" },
};

export const DEALERSHIP_NAME = "Apex Motors";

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

/**
 * Inject Cloudinary f_auto,q_auto (and optional width limit) into delivery URLs.
 */
export const optimizeImageUrl = (url, { width } = {}) => {
  if (typeof url !== "string" || !url.includes("res.cloudinary.com")) {
    return url;
  }

  const marker = "/image/upload/";
  const idx = url.indexOf(marker);
  if (idx === -1) return url;

  const afterUpload = url.slice(idx + marker.length);
  if (afterUpload.startsWith("f_auto,q_auto")) {
    return url;
  }

  const transforms = ["f_auto", "q_auto"];
  if (width) {
    transforms.push(`w_${width}`, "c_limit");
  }

  return `${url.slice(0, idx + marker.length)}${transforms.join(",")}/${afterUpload}`;
};
