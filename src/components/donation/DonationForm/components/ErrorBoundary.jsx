// FILE: apps/frontend/src/components/donation/DonationForm/components/ErrorBoundary.jsx

import React from "react";
import PropTypes from "prop-types";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to console or error reporting service
    console.error("DonationForm Error:", error, errorInfo);
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // You can also log the error to an error reporting service here
    // Example: Sentry.captureException(error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="donation-form-container">
          <div className="error-message" role="alert">
            <h3>Something went wrong with the donation form</h3>
            <p>We apologize for the inconvenience. Please try refreshing the page or contact support.</p>
            <details style={{ marginTop: "1rem", fontSize: "12px", color: "#666" }}>
              <summary>Technical Details (for developers)</summary>
              <pre style={{ whiteSpace: "pre-wrap", marginTop: "0.5rem" }}>
                {this.state.error && this.state.error.toString()}
                <br />
                {this.state.errorInfo.componentStack}
              </pre>
            </details>
            <button 
              type="button"
              className="btn-secondary"
              onClick={() => window.location.reload()}
              style={{ marginTop: "1rem" }}
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;