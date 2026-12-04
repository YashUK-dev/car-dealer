import { useEffect } from "react";

import { DEALERSHIP_NAME } from "../../utils/carFormatters";

function upsertMetaTag(attributeName, attributeValue, content) {
  const selector = `meta[${attributeName}="${attributeValue}"]`;
  let tag = document.head.querySelector(selector);

  if (!content) {
    if (tag) tag.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

function PageMeta({
  title,
  description,
  image = "",
  type = "website",
}) {
  useEffect(() => {
    const fullTitle = title
      ? title.includes(DEALERSHIP_NAME)
        ? title
        : `${title} | ${DEALERSHIP_NAME}`
      : `${DEALERSHIP_NAME} | Curated Pre-Owned Vehicles`;

    document.title = fullTitle;

    upsertMetaTag("name", "description", description);
    upsertMetaTag("property", "og:site_name", DEALERSHIP_NAME);
    upsertMetaTag("property", "og:type", type);
    upsertMetaTag("property", "og:title", fullTitle);
    upsertMetaTag("property", "og:description", description);
    upsertMetaTag("property", "og:url", window.location.href);
    upsertMetaTag("property", "og:image", image);
    upsertMetaTag(
      "name",
      "twitter:card",
      image ? "summary_large_image" : "summary",
    );
    upsertMetaTag("name", "twitter:title", fullTitle);
    upsertMetaTag("name", "twitter:description", description);
    upsertMetaTag("name", "twitter:image", image);
  }, [title, description, image, type]);

  return null;
}

export default PageMeta;
