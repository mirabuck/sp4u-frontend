// FILE: apps/frontend/src/components/donation/DonationForm/components/AmountSelector.jsx

import React from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";

export const AmountSelector = ({
  selectedAmount,
  customAmount,
  onAmountSelect,
  onCustomAmountChange,
  predefinedAmounts,
  className = "",
}) => {
  const { t } = useTranslation();

  return (
    <div className={`amount-selector ${className}`}>
      <div
        className="amount-buttons"
        role="radiogroup"
        aria-label={t("amountSelector.label")}
      >
        {predefinedAmounts.map((amount) => (
          <button
            key={amount}
            type="button"
            role="radio"
            aria-checked={selectedAmount === amount}
            className={`amount-button ${selectedAmount === amount ? "active" : ""}`}
            onClick={() => onAmountSelect(amount)}
          >
            {t("amountSelector.currencySymbol")}
            {amount}
          </button>
        ))}
        <button
          key="other"
          type="button"
          role="radio"
          aria-checked={selectedAmount === "other"}
          className={`amount-button ${selectedAmount === "other" ? "active" : ""}`}
          onClick={() => onAmountSelect("other")}
        >
          {t("amountSelector.other")}
        </button>
      </div>

      {selectedAmount === "other" && (
        <div className="custom-amount-container">
          <span className="currency-symbol" aria-hidden="true">
            {t("amountSelector.currencySymbol")}
          </span>
          <input
            type="text"
            inputMode="decimal"
            placeholder={t("amountSelector.customPlaceholder")}
            value={customAmount}
            onChange={(e) => onCustomAmountChange(e.target.value)}
            className="form-input custom-amount-input"
            aria-label={t("amountSelector.customAriaLabel")}
            required={selectedAmount === "other"}
            autoFocus
          />
        </div>
      )}
    </div>
  );
};

AmountSelector.propTypes = {
  selectedAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  customAmount: PropTypes.string.isRequired,
  onAmountSelect: PropTypes.func.isRequired,
  onCustomAmountChange: PropTypes.func.isRequired,
  predefinedAmounts: PropTypes.arrayOf(PropTypes.number).isRequired,
  className: PropTypes.string,
};
