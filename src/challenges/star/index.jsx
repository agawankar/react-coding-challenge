import { useState } from "react";

const STAR_LENGTH = 5;
const starsArray = Array.from({ length: STAR_LENGTH }, (_, index) => index + 1);
const Star = () => {
  const [stars, setStars] = useState(0);
  return (
    <div>
      {starsArray.map((star) => (
        <span
          key={star}
          style={{
            fontSize: 20,
            color: star <= stars ? "orange" : "gray",
            cursor: "pointer",
          }}
          onClick={() => setStars(star)}
        >
          ★
        </span>
      ))}
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "8px 16px",
          marginLeft: 30,
          fontSize: "14px",
          fontWeight: 500,
          color: "#334155",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          cursor: "pointer",
          boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
        }}
        disabled={stars === 0}
        onClick={() => setStars(0)}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>
      <div
        style={{ marginTop: 20, fontSize: 12 }}
      >{`Selected ${stars} out of ${starsArray.length}`}</div>
    </div>
  );
};

export default Star;
