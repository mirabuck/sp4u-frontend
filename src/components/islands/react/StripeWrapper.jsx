import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
// Use path alias set in astro.config.mjs for cleaner imports
import DonationForm from "@donation/DonationForm/DonationForm.jsx";

/**
 * Initialise Stripe once.  Falls back to a clearly-labelled placeholder key in non-prod
 * so local dev still renders the component (but will throw at runtime if you try to pay).
 */
const STRIPE_PUBLISHABLE_KEY =
  import.meta.env.PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "pk_test_placeholder";

const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);

export default function StripeWrapper() {
  if (STRIPE_PUBLISHABLE_KEY === "pk_test_placeholder") {
    console.error(
      "⚠  PUBLIC_STRIPE_KEY is missing.  Payments will fail until you supply a real key."
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <DonationForm />
    </Elements>
  );
}
