import React from "react";
import ReCAPTCHA from "react-google-recaptcha";

export const DonorInfo = ({
  name,
  email,
  agreedToTerms,
  recaptchaSiteKey,
  onNameChange,
  onEmailChange,
  onTermsChange,
  onRecaptchaChange,
  privacyPolicyUrl = "/privacy-policy",
  className = ""
}) => {
  return (
    <div className={`donor-info ${className}`}>
      <input
        type="text"
        placeholder="Name and Surname"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        className="form-input"
        required
        aria-label="Full name"
        autoComplete="name"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        className="form-input"
        required
        aria-label="Email address"
        autoComplete="email"
      />
      
      {recaptchaSiteKey && recaptchaSiteKey !== "dummy" && recaptchaSiteKey !== "" && (
        <div className="recaptcha-container">
          <ReCAPTCHA
            sitekey={recaptchaSiteKey}
            onChange={onRecaptchaChange}
            aria-label="reCAPTCHA verification"
          />
        </div>
      )}
      
      <label className="terms-label">
        <input
          type="checkbox"
          checked={agreedToTerms}
          onChange={(e) => onTermsChange(e.target.checked)}
          aria-label="Agree to terms and conditions"
        />
        <span>
          I agree to the{" "}
          <a
            href="/terms-and-conditions"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Terms and conditions (opens in new tab)"
          >
            terms and conditions
          </a>
          {" "}and{" "}
          <a
            href={privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Privacy policy (opens in new tab)"
          >
            privacy policy
          </a>
        </span>
      </label>
    </div>
  );
};
