
export const ErrorMessages = {
  STRIPE_NOT_READY:
    "Stripe hasn't initialized yet. Please wait a moment and retry.",
  MISSING_NAME: "Please enter your name.",
  INVALID_EMAIL: "Please enter a valid email.",
  TERMS_NOT_ACCEPTED: "You must agree to the terms to give.",
  INVALID_AMOUNT: "Please specify a valid amount (minimum $1).",
  MISSING_CAPTCHA: "Please complete the reCAPTCHA.",
  GENERIC_ERROR: "An error occurred. Please try again.",
  PAYMENT_FAILED: "Payment failed. Please try again.",
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const convertToCents = (amount) => Math.round(Number(amount) * 100);

const createPaymentIntent = async (payload) => {
  const apiUrl = import.meta.env.PUBLIC_API_URL || 'http://localhost:4000';
  const response = await fetch(`${apiUrl}/api/donations/create-payment-intent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Failed to create payment intent");
  }
  return response.json();
};

const confirmCardPayment = async ({
  stripe,
  elements,
  clientSecret,
  email,
}) => {
  const { error } = await stripe.confirmCardPayment(clientSecret, {
    payment_method: {
      card: elements.getElement("card"), 
      billing_details: {
        email: email,
      },
    },
  });

  if (error) {
    //  (e.g., card declined)
    throw error;
  }
};

/**
 * Validates the entire form state before submission.
 * @param {object} state - The state object from the useDonationForm hook.
 * @returns {string|null} An error message string or null if valid.
 */
const validateForm = (state) => {
  const {
    name,
    email,
    agreedToTerms,
    recaptchaToken,
    customAmount,
    selectedAmount,
  } = state;
  const finalAmount =
    selectedAmount === "other" ? Number(customAmount) : selectedAmount;

  if (!name.trim()) return ErrorMessages.MISSING_NAME;
  if (!isValidEmail(email)) return ErrorMessages.INVALID_EMAIL;
  if (!finalAmount || finalAmount < 1) return ErrorMessages.INVALID_AMOUNT;
  if (!agreedToTerms) return ErrorMessages.TERMS_NOT_ACCEPTED;
  
  // Only require reCAPTCHA if it's configured
  const RECAPTCHA_KEY = import.meta.env.PUBLIC_RECAPTCHA_SITE_KEY;
  if (RECAPTCHA_KEY && RECAPTCHA_KEY !== "dummy" && RECAPTCHA_KEY !== "" && !recaptchaToken) {
    return ErrorMessages.MISSING_CAPTCHA;
  }

  return null; // All good
};

// --- NEW: Centralized Payment Processing Logic ---
/**
 * Orchestrates the entire payment flow.
 * @param {object} { state, stripe, elements }
 * @returns {Promise<object>} The result of the payment confirmation.
 */
const processStripePayment = async ({ state, stripe, elements }) => {
  if (!stripe || !elements) {
    throw new Error(ErrorMessages.STRIPE_NOT_READY);
  }

  const {
    name,
    email,
    isMonthly,
    recaptchaToken,
    customAmount,
    selectedAmount,
  } = state;
  const finalAmount =
    selectedAmount === "other" ? customAmount : selectedAmount;

  // 1. Create a Payment Intent on your server
  const { clientSecret } = await createPaymentIntent({
    amount: convertToCents(finalAmount),
    email,
    name,
    monthly: isMonthly,
    recaptchaToken,
  });

  // 2. Confirm the payment on the client
  const result = await stripe.confirmCardPayment(clientSecret, {
    payment_method: {
      card: elements.getElement("card"), 
      billing_details: {
        name: name,
        email: email,
      },
    },
  });

  if (result.error) {
    // This will catch card errors (e.g., decline, wrong CVC)
    throw new Error(result.error.message || ErrorMessages.PAYMENT_FAILED);
  }

  return result;
};


export const paymentService = {
  validateForm,
  processStripePayment,
};
