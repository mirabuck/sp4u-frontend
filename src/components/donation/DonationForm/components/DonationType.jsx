import React from "react";

export const DonationType = ({
  isMonthly,
  onTypeChange,
  className = ""
}) => {
  return (
    <div 
      className={`donation-type ${className}`}
      role="radiogroup"
      aria-label="Select donation frequency"
    >
      <button
        onClick={() => onTypeChange(false)}
        className={`type-button ${!isMonthly ? "active" : ""}`}
        aria-pressed={!isMonthly}
        type="button"
      >
        One time
      </button>
      <button
        onClick={() => onTypeChange(true)}
        className={`type-button ${isMonthly ? "active" : ""}`}
        aria-pressed={isMonthly}
        type="button"
      >
        Monthly ♥
      </button>
    </div>
  );
};
