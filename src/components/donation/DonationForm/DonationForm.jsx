// FILE: apps/frontend/src/components/donation/DonationForm/DonationForm.jsx

import React from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import {
  Elements,
  CardElement,
  ElementsConsumer,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import { useDonationForm } from "./hooks/useDonationForm";
import { AmountSelector } from "./components/AmountSelector";
import { DonationType } from "./components/DonationType";
import { DonorInfo } from "./components/DonorInfo";
import { PaymentTabs } from "./components/PaymentTabs";
import { SuccessView } from "./components/SuccessView";
import { OtherPaymentMethods } from "./components/OtherPaymentMethods";
import ErrorBoundary from "./components/ErrorBoundary";

import "./DonationForm.css";

// Load Stripe outside of a component's render to avoid recreating the object on every render.
const STRIPE_KEY = import.meta.env.PUBLIC_STRIPE_PUBLISHABLE_KEY;
const RECAPTCHA_KEY = import.meta.env.PUBLIC_RECAPTCHA_SITE_KEY;

if (!STRIPE_KEY) {
  console.error("PUBLIC_STRIPE_PUBLISHABLE_KEY is not defined in environment variables");
}

if (!RECAPTCHA_KEY) {
  console.warn("PUBLIC_RECAPTCHA_SITE_KEY is not defined in environment variables");
}

const stripePromise = STRIPE_KEY ? loadStripe(STRIPE_KEY) : null;

// This inner component receives stripe and elements as props from the ElementsConsumer
const InnerDonationForm = ({ stripe, elements }) => {
  const { t } = useTranslation();
  const { state, updateState, handleCustomAmountChange, handleSubmit } =
    useDonationForm({ stripe, elements });

  const predefinedAmounts = [5, 10, 25, 50, 100];

  if (state.isSuccess) {
    const finalAmount =
      state.selectedAmount === "other"
        ? state.customAmount
        : state.selectedAmount;
    return (
      <SuccessView
        amount={finalAmount}
        isMonthly={state.isMonthly}
        transactionId={state.transactionId}
      />
    );
  }

  // Handle case where Stripe is not available
  if (!stripePromise) {
    return (
      <div className="donation-form-container">
        <div className="error-message" role="alert">
          Payment system is not available. Please check your configuration.
        </div>
      </div>
    );
  }

  return (
    <div className="donation-form-container">
      <form className="donation-form" onSubmit={handleSubmit} noValidate>
        <PaymentTabs
          activeTab={state.activeTab}
          onTabChange={(tab) => updateState("activeTab", tab)}
        />

        {state.activeTab === "Card / Wallet" ? (
          <>
            <p className="donation-form__description">
              {t("donationForm.description")}
            </p>

            <AmountSelector
              selectedAmount={state.selectedAmount}
              customAmount={state.customAmount}
              onAmountSelect={(amount) => updateState("selectedAmount", amount)}
              onCustomAmountChange={handleCustomAmountChange}
              predefinedAmounts={predefinedAmounts}
            />

            <DonationType
              isMonthly={state.isMonthly}
              onTypeChange={(isMonthly) => updateState("isMonthly", isMonthly)}
            />

            <div className="stripe-card-element">
              <label className="form-label">
                {t("donationForm.cardDetailsLabel")}
              </label>
              <CardElement
                options={{ style: { base: { fontSize: "16px" } } }}
              />
            </div>

            <DonorInfo
              name={state.name}
              email={state.email}
              agreedToTerms={state.agreedToTerms}
              onNameChange={(val) => updateState("name", val)}
              onEmailChange={(val) => updateState("email", val)}
              onTermsChange={(val) => updateState("agreedToTerms", val)}
              recaptchaSiteKey={RECAPTCHA_KEY || ""}
              onRecaptchaChange={(token) =>
                updateState("recaptchaToken", token)
              }
              privacyPolicyUrl="/privacy-policy"
            />

            {state.error && (
              <div className="error-message" role="alert" aria-live="polite">
                {state.error}
              </div>
            )}

            <button
              type="submit"
              className="donate-button"
              disabled={state.isLoading || !stripe}
            >
              {state.isLoading
                ? t("donationForm.processing")
                : t("donationForm.submitButton")}
            </button>
          </>
        ) : (
          <OtherPaymentMethods method={state.activeTab} />
        )}
      </form>
    </div>
  );
};

InnerDonationForm.propTypes = {
  stripe: PropTypes.object,
  elements: PropTypes.object,
};

// The main export wraps the form with Stripe's Elements provider and ErrorBoundary
export const DonationForm = () => (
  <ErrorBoundary>
    <Elements stripe={stripePromise}>
      <ElementsConsumer>
        {({ stripe, elements }) => (
          <InnerDonationForm stripe={stripe} elements={elements} />
        )}
      </ElementsConsumer>
    </Elements>
  </ErrorBoundary>
);

export default DonationForm;
