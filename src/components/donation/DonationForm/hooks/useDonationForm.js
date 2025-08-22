import { useState, useCallback, useEffect } from "react";
import { paymentService } from "../utils/paymentService";

const PREDEFINED_AMOUNTS = [5, 10, 25, 50, 100];

export const useDonationForm = ({ stripe, elements }) => {
  const [state, setState] = useState({
    activeTab: "Card / Wallet",
    selectedAmount: 25,
    customAmount: "",
    isMonthly: false,
    name: "",
    email: "",
    agreedToTerms: false,
    error: "",
    isLoading: false,
    isSuccess: false,
    clientSecret: null,
    recaptchaToken: null,
    transactionId: null
  });

  // Initialize form with URL params if present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = Number(params.get("amount"));
    if (raw) {
      if (PREDEFINED_AMOUNTS.includes(raw)) {
        setState(prev => ({ ...prev, selectedAmount: raw }));
      } else {
        setState(prev => ({
          ...prev,
          selectedAmount: "other",
          customAmount: String(raw)
        }));
      }
    }
  }, []);

  const updateState = useCallback((field, value) => {
    setState(prev => ({ ...prev, [field]: value, error: "" }));
  }, []);

  const setError = useCallback((error) => {
    setState(prev => ({ ...prev, error, isLoading: false }));
  }, []);

  const handleCustomAmountChange = useCallback((value) => {
    // Sanitize input - only allow numbers and decimal point
    const sanitized = value.replace(/[^0-9.]/g, "");
    
    // Prevent multiple decimal points
    const parts = sanitized.split(".");
    const cleanValue = parts.length > 2
      ? parts[0] + "." + parts.slice(1).join("")
      : sanitized;
    
    // Limit to 2 decimal places
    const finalValue = cleanValue.includes(".")
      ? cleanValue.substring(0, cleanValue.indexOf(".") + 3)
      : cleanValue;
    
    updateState("customAmount", finalValue);
  }, [updateState]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    setState(prev => ({ ...prev, isLoading: true, error: "" }));

    try {
      // Validate form
      const validationError = paymentService.validateForm(state);
      if (validationError) {
        setError(validationError);
        return;
      }

      // Process payment based on active tab
      if (state.activeTab === "Card / Wallet") {
        if (!stripe || !elements) {
          setError("Payment system is not ready. Please try again.");
          return;
        }

        const result = await paymentService.processStripePayment({
          state,
          stripe,
          elements
        });

        // Payment successful
        setState(prev => ({
          ...prev,
          isLoading: false,
          isSuccess: true,
          transactionId: result.paymentIntent?.id
        }));

      } else {
        // For other payment methods, just show success (they're informational)
        setState(prev => ({
          ...prev,
          isLoading: false,
          isSuccess: true
        }));
      }

    } catch (error) {
      console.error("Payment error:", error);
      setError(error.message || "An error occurred. Please try again.");
    }
  }, [state, stripe, elements, setError]);

  const resetForm = useCallback(() => {
    setState({
      activeTab: "Card / Wallet",
      selectedAmount: 25,
      customAmount: "",
      isMonthly: false,
      name: "",
      email: "",
      agreedToTerms: false,
      error: "",
      isLoading: false,
      isSuccess: false,
      clientSecret: null,
      recaptchaToken: null,
      transactionId: null
    });
  }, []);

  return {
    state,
    updateState,
    handleCustomAmountChange,
    handleSubmit,
    resetForm,
    PREDEFINED_AMOUNTS
  };
};
