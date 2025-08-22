import React from "react";

const PAYMENT_TABS = [
  { key: "Card / Wallet", label: "Card / Wallet" },
  { key: "Patron", label: "Patron" },
  { key: "Monobank", label: "Monobank" },
  { key: "IBAN", label: "IBAN" },
  { key: "Crypto", label: "Crypto" }
];

export const PaymentTabs = ({
  activeTab,
  onTabChange,
  className = ""
}) => {
  return (
    <div 
      className={`tabs ${className}`}
      role="tablist"
      aria-label="Payment methods"
    >
      {PAYMENT_TABS.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={activeTab === tab.key}
          aria-controls={`${tab.key}-panel`}
          id={`${tab.key}-tab`}
          onClick={() => onTabChange(tab.key)}
          className={`tab ${activeTab === tab.key ? "active" : ""}`}
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export const PaymentTabPanel = ({
  id,
  active,
  children,
  className = ""
}) => {
  if (!active) return null;

  return (
    <div
      role="tabpanel"
      id={`${id}-panel`}
      aria-labelledby={`${id}-tab`}
      className={`tab-content ${className}`}
    >
      {children}
    </div>
  );
};
