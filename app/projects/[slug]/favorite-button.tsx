"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      style={{
        padding: "10px 20px",
        backgroundColor: isFavorite ? "#16a34a" : "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        marginTop: "15px",
      }}
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
