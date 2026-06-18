import React from "react";
import "./PropertyHighlights.css";

// Highlights to display – values fallback to dash if missing
const highlights = [
  { label: "Property Score", key: "score", fallback: "8.5/10" },
  { label: "Furnishing", key: "furnishingType" },
  { label: "Water Availability", key: "waterSupply" },
  { label: "Internet", key: "wifiAvailable" },
  { label: "Security Rating", key: "securityRating", fallback: "9/10" },
  { label: "Nearby Schools", key: "nearbySchools" },
  { label: "Nearby Hospitals", key: "nearbyHospitals" },
  { label: "Metro/Bus Stop", key: "nearbyTransport" },
];

export const PropertyHighlights = ({ property }) => (
  <div className="highlights-grid">
    {highlights.map((h, idx) => {
      const val = property[h.key] ?? h.fallback ?? "—";
      return (
        <div className="highlight-card" key={idx}>
          <div className="highlight-label">{h.label}</div>
          <div className="highlight-value">{val}</div>
        </div>
      );
    })}
  </div>
);
