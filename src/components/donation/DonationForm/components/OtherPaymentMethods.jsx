// FILE: apps/frontend/src/components/donation/DonationForm/components/OtherPaymentMethods.jsx

import React from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";

export const OtherPaymentMethods = ({ method }) => {
  const { t } = useTranslation();

  const renderPaymentMethod = () => {
    switch (method) {
      case "Patron":
        return (
          <div className="payment-method-content">
            <h3>{t("paymentMethods.patron.title")}</h3>
            <p>{t("paymentMethods.patron.description")}</p>
            <div className="patron-info">
              <p><strong>{t("paymentMethods.patron.accountNumber")}:</strong> 4149 4991 0000 0000</p>
              <p><strong>{t("paymentMethods.patron.recipientName")}:</strong> Safe Passage 4 Ukraine</p>
              <p><strong>{t("paymentMethods.patron.purpose")}:</strong> {t("paymentMethods.patron.donationPurpose")}</p>
            </div>
            <div className="qr-code-placeholder">
              <p>{t("paymentMethods.patron.qrCodeInfo")}</p>
            </div>
          </div>
        );

      case "Monobank":
        return (
          <div className="payment-method-content">
            <h3>{t("paymentMethods.monobank.title")}</h3>
            <p>{t("paymentMethods.monobank.description")}</p>
            <div className="monobank-info">
              <p><strong>{t("paymentMethods.monobank.cardNumber")}:</strong> 5375 4141 0000 0000</p>
              <p><strong>{t("paymentMethods.monobank.recipientName")}:</strong> Safe Passage 4 Ukraine</p>
            </div>
            <div className="qr-code-placeholder">
              <p>{t("paymentMethods.monobank.qrCodeInfo")}</p>
            </div>
          </div>
        );

      case "IBAN":
        return (
          <div className="payment-method-content">
            <h3>{t("paymentMethods.iban.title")}</h3>
            <p>{t("paymentMethods.iban.description")}</p>
            <div className="iban-info">
              <p><strong>{t("paymentMethods.iban.accountNumber")}:</strong> UA000000000000000000000000000</p>
              <p><strong>{t("paymentMethods.iban.bankName")}:</strong> Example Bank</p>
              <p><strong>{t("paymentMethods.iban.swiftCode")}:</strong> EXAMPLEUA</p>
              <p><strong>{t("paymentMethods.iban.recipientName")}:</strong> Safe Passage 4 Ukraine</p>
              <p><strong>{t("paymentMethods.iban.purpose")}:</strong> {t("paymentMethods.iban.donationPurpose")}</p>
            </div>
          </div>
        );

      case "Crypto":
        return (
          <div className="payment-method-content">
            <h3>{t("paymentMethods.crypto.title")}</h3>
            <p>{t("paymentMethods.crypto.description")}</p>
            <div className="crypto-addresses">
              <div className="crypto-option">
                <h4>Bitcoin (BTC)</h4>
                <p className="crypto-address">bc1qexampleaddresshere000000000000000</p>
                <button 
                  type="button" 
                  className="copy-button"
                  onClick={() => navigator.clipboard.writeText("bc1qexampleaddresshere000000000000000")}
                >
                  {t("paymentMethods.crypto.copyAddress")}
                </button>
              </div>
              <div className="crypto-option">
                <h4>Ethereum (ETH)</h4>
                <p className="crypto-address">0xExampleEthereumAddressHere000000000000</p>
                <button 
                  type="button" 
                  className="copy-button"
                  onClick={() => navigator.clipboard.writeText("0xExampleEthereumAddressHere000000000000")}
                >
                  {t("paymentMethods.crypto.copyAddress")}
                </button>
              </div>
              <div className="crypto-option">
                <h4>USDT (TRC20)</h4>
                <p className="crypto-address">TExampleUSDTAddressHere000000000000000</p>
                <button 
                  type="button" 
                  className="copy-button"
                  onClick={() => navigator.clipboard.writeText("TExampleUSDTAddressHere000000000000000")}
                >
                  {t("paymentMethods.crypto.copyAddress")}
                </button>
              </div>
            </div>
            <div className="crypto-warning">
              <p>{t("paymentMethods.crypto.warning")}</p>
            </div>
          </div>
        );

      default:
        return (
          <div className="payment-method-content">
            <h3>{t("paymentMethods.comingSoon.title")}</h3>
            <p>{t("paymentMethods.comingSoon.description")}</p>
            <p>{t("paymentMethods.comingSoon.useCard")}</p>
          </div>
        );
    }
  };

  return (
    <div className="other-payment-methods">
      {renderPaymentMethod()}
      
      <div className="contact-info">
        <p>{t("paymentMethods.contactInfo")}</p>
        <a href="mailto:donations@safepassage4ukraine.org">
          donations@safepassage4ukraine.org
        </a>
      </div>
    </div>
  );
};

OtherPaymentMethods.propTypes = {
  method: PropTypes.string.isRequired,
};