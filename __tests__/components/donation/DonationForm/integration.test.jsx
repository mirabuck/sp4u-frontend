// FILE: apps/frontend/src/components/donation/DonationForm/__tests__/integration.test.jsx

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import { DonationForm } from '../../../../src/components/donation/DonationForm/DonationForm';

// Mock all external dependencies
vi.mock('@stripe/stripe-js', () => ({
  loadStripe: vi.fn(() => Promise.resolve({
    elements: vi.fn(() => ({
      create: vi.fn(() => ({
        mount: vi.fn(),
        unmount: vi.fn(),
        on: vi.fn(),
        off: vi.fn(),
      })),
      getElement: vi.fn(() => ({})),
    })),
    confirmCardPayment: vi.fn(),
  })),
}));

vi.mock('@stripe/react-stripe-js', () => ({
  Elements: ({ children }) => children,
  ElementsConsumer: ({ children }) => children({ 
    stripe: {
      confirmCardPayment: vi.fn(() => Promise.resolve({ 
        error: null,
        paymentIntent: { id: 'pi_test_123' }
      })),
    }, 
    elements: {
      getElement: vi.fn(() => ({})),
    }
  }),
  CardElement: () => <div data-testid="card-element">Card Element</div>,
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key, options) => {
      const translations = {
        'donationForm.description': 'Donate securely with card, ACH, Apple Pay, Google Pay and more — powered by Stripe.',
        'donationForm.cardDetailsLabel': 'Card Details',
        'donationForm.processing': 'Processing...',
        'donationForm.submitButton': 'DONATE NOW',
        'amountSelector.label': 'Select donation amount',
        'amountSelector.currencySymbol': '$',
        'amountSelector.other': 'Other',
        'amountSelector.customPlaceholder': 'Enter amount',
        'amountSelector.customAriaLabel': 'Custom donation amount',
        'successView.title': 'Thank You for Your Donation!',
        'successView.message': 'Your {{frequency}} donation of {{amount}} has been processed successfully.',
        'successView.monthly': 'monthly',
        'successView.oneTime': 'one-time',
        'successView.returnHome': 'Return to Home',
        'successView.donateAgain': 'Donate Again',
      };
      
      if (options && typeof options === 'object') {
        let result = translations[key] || key;
        Object.keys(options).forEach(optionKey => {
          result = result.replace(`{{${optionKey}}}`, options[optionKey]);
        });
        return result;
      }
      
      return translations[key] || key;
    },
  }),
}));

vi.mock('react-google-recaptcha', () => ({
  default: function MockReCAPTCHA({ onChange }) {
    return (
      <div
        data-testid="recaptcha"
        onClick={() => onChange && onChange('mock-recaptcha-token')}
      >
        Mock reCAPTCHA
      </div>
    );
  }
}));

// Mock fetch for API calls
global.fetch = vi.fn();

const originalEnv = process.env;
beforeEach(() => {
  process.env = {
    ...originalEnv,
    REACT_APP_STRIPE_PUBLISHABLE_KEY: 'pk_test_mock_key',
    REACT_APP_RECAPTCHA_SITE_KEY: 'mock_recaptcha_key',
  };
  
  fetch.mockClear();
});

afterEach(() => {
  process.env = originalEnv;
});

describe('DonationForm Integration Tests', () => {
  test('complete donation flow - one-time payment', async () => {
    const user = userEvent.setup();
    
    // Mock successful API response
    fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
    });
    
    render(<DonationForm />);
    
    // Step 1: Select amount
    const amount50Button = screen.getByText('$50');
    await user.click(amount50Button);
    expect(amount50Button).toHaveClass('active');
    
    // Step 2: Keep one-time donation (default)
    const oneTimeButton = screen.getByText('One time');
    expect(oneTimeButton).toHaveClass('active');
    
    // Step 3: Fill donor information
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    
    // Step 4: Complete reCAPTCHA
    const recaptcha = screen.getByTestId('recaptcha');
    await user.click(recaptcha);
    
    // Step 5: Agree to terms
    const termsCheckbox = screen.getByRole('checkbox');
    await user.click(termsCheckbox);
    
    // Step 6: Submit form
    const submitButton = screen.getByText('DONATE NOW');
    await user.click(submitButton);
    
    // Should show processing state
    await waitFor(() => {
      expect(screen.getByText('Processing...')).toBeInTheDocument();
    });
    
    // Should call API with correct data
    expect(fetch).toHaveBeenCalledWith('/api/payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: 5000, // $50 in cents
        email: 'john@example.com',
        name: 'John Doe',
        monthly: false,
        recaptchaToken: 'mock-recaptcha-token',
      }),
    });
    
    // Should eventually show success page
    await waitFor(() => {
      expect(screen.getByText('Thank You for Your Donation!')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Your one-time donation of $50 has been processed successfully.')).toBeInTheDocument();
  });

  test('complete donation flow - monthly payment with custom amount', async () => {
    const user = userEvent.setup();
    
    fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
    });
    
    render(<DonationForm />);
    
    // Step 1: Select custom amount
    const otherButton = screen.getByText('Other');
    await user.click(otherButton);
    
    const customInput = screen.getByPlaceholderText('Enter amount');
    await user.type(customInput, '75.50');
    
    // Step 2: Select monthly donation
    const monthlyButton = screen.getByText('Monthly ♥');
    await user.click(monthlyButton);
    expect(monthlyButton).toHaveClass('active');
    
    // Step 3: Fill donor information
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    
    await user.type(nameInput, 'Jane Smith');
    await user.type(emailInput, 'jane@example.com');
    
    // Step 4: Complete reCAPTCHA
    const recaptcha = screen.getByTestId('recaptcha');
    await user.click(recaptcha);
    
    // Step 5: Agree to terms
    const termsCheckbox = screen.getByRole('checkbox');
    await user.click(termsCheckbox);
    
    // Step 6: Submit form
    const submitButton = screen.getByText('DONATE NOW');
    await user.click(submitButton);
    
    // Should call API with correct data
    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith('/api/payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 7550, // $75.50 in cents
          email: 'jane@example.com',
          name: 'Jane Smith',
          monthly: true,
          recaptchaToken: 'mock-recaptcha-token',
        }),
      });
    });
    
    // Should show success page with monthly donation message
    await waitFor(() => {
      expect(screen.getByText('Your monthly donation of $75.50 has been processed successfully.')).toBeInTheDocument();
    });
  });

  test('handles payment errors gracefully', async () => {
    const user = userEvent.setup();
    
    // Mock API error
    fetch.mockRejectedValueOnce(new Error('Payment failed'));
    
    render(<DonationForm />);
    
    // Fill out form quickly
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    const termsCheckbox = screen.getByRole('checkbox');
    const recaptcha = screen.getByTestId('recaptcha');
    const submitButton = screen.getByText('DONATE NOW');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.click(recaptcha);
    await user.click(termsCheckbox);
    await user.click(submitButton);
    
    // Should show error message
    await waitFor(() => {
      expect(screen.getByText(/Payment failed/)).toBeInTheDocument();
    });
    
    // Form should be re-enabled
    expect(submitButton).not.toBeDisabled();
    expect(submitButton).toHaveTextContent('DONATE NOW');
  });

  test('switches between payment methods', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    // Default should show card form
    expect(screen.getByTestId('card-element')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Name and Surname')).toBeInTheDocument();
    
    // Switch to Patron
    const patronTab = screen.getByText('Patron');
    await user.click(patronTab);
    
    // Should show Patron payment info instead of card form
    expect(screen.getByText('Patron Payment')).toBeInTheDocument();
    expect(screen.queryByTestId('card-element')).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText('Name and Surname')).not.toBeInTheDocument();
    
    // Switch to Crypto
    const cryptoTab = screen.getByText('Crypto');
    await user.click(cryptoTab);
    
    // Should show crypto payment info
    expect(screen.getByText('Cryptocurrency Donation')).toBeInTheDocument();
    expect(screen.getByText('Bitcoin (BTC)')).toBeInTheDocument();
    expect(screen.getByText('Ethereum (ETH)')).toBeInTheDocument();
  });

  test('validates form before submission', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    const submitButton = screen.getByText('DONATE NOW');
    
    // Try to submit empty form
    await user.click(submitButton);
    
    // Should show validation error
    await waitFor(() => {
      expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    });
    
    // Should not call API
    expect(fetch).not.toHaveBeenCalled();
  });

  test('handles URL parameters for amount', () => {
    // Mock URL with amount parameter
    delete window.location;
    window.location = { search: '?amount=100' };
    
    render(<DonationForm />);
    
    // Should select $100 amount
    const amount100Button = screen.getByText('$100');
    expect(amount100Button).toHaveClass('active');
  });

  test('handles URL parameters for custom amount', () => {
    // Mock URL with custom amount parameter
    delete window.location;
    window.location = { search: '?amount=75' };
    
    render(<DonationForm />);
    
    // Should select "Other" and show custom amount
    const otherButton = screen.getByText('Other');
    expect(otherButton).toHaveClass('active');
    
    const customInput = screen.getByPlaceholderText('Enter amount');
    expect(customInput).toHaveValue('75');
  });

  test('copy functionality works for crypto addresses', async () => {
    const user = userEvent.setup();
    
    // Mock clipboard API
    const mockWriteText = vi.fn(() => Promise.resolve());
    Object.assign(navigator, {
      clipboard: { writeText: mockWriteText },
    });
    
    render(<DonationForm />);
    
    // Switch to crypto tab
    const cryptoTab = screen.getByText('Crypto');
    await user.click(cryptoTab);
    
    // Click copy button for Bitcoin
    const copyButtons = screen.getAllByText('Copy Address');
    await user.click(copyButtons[0]);
    
    // Should call clipboard API
    expect(mockWriteText).toHaveBeenCalledWith('bc1qexampleaddresshere000000000000000');
  });
});