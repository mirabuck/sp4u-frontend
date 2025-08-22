// FILE: apps/frontend/src/components/donation/DonationForm/components/SuccessView.jsx

import React from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";

export const SuccessView = ({ amount, isMonthly = false, transactionId }) => {
  const { t } = useTranslation();

  return (
    <div className="success-view">
      <div className="success-icon">
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="12" fill="#28a745" />
          <path
            d="M9 12l2 2 4-4"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      <h2 className="success-title">
        {t("successView.title")}
      </h2>
      
      <p className="success-message">
        {t("successView.message", {
          amount: `$${amount}`,
          frequency: isMonthly ? t("successView.monthly") : t("successView.oneTime")
        })}
      </p>
      
      {transactionId && (
        <p className="transaction-id">
          {t("successView.transactionId")}: {transactionId}
        </p>
      )}
      
      <div className="success-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => window.location.href = "/"}
        >
          {t("successView.returnHome")}
        </button>
        
        <button
          type="button"
          className="btn-secondary"
          onClick={() => window.location.href = "/donate"}
        >
          {t("successView.donateAgain")}
        </button>
      </div>
      
      <div className="success-info">
        <p className="receipt-info">
          {t("successView.receiptInfo")}
        </p>
        
        <p className="tax-info">
          {t("successView.taxInfo")}
        </p>
      </div>
    </div>
  );
};

SuccessView.propTypes = {
  amount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  isMonthly: PropTypes.bool,
  transactionId: PropTypes.string,
};