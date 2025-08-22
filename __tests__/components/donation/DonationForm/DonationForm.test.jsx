// FILE: apps/frontend/src/components/donation/DonationForm/__tests__/DonationForm.test.jsx

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import { DonationForm } from '../../../../src/components/donation/DonationForm/DonationForm';

// Mock Stripe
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
    confirmCardPayment: vi.fn(() => Promise.resolve({ error: null })),
  })),
}));

vi.mock('@stripe/react-stripe-js', () => ({
  Elements: ({ children }) => children,
  ElementsConsumer: ({ children }) => children({ 
    stripe: {
      confirmCardPayment: vi.fn(() => Promise.resolve({ error: null })),
    }, 
    elements: {
      getElement: vi.fn(() => ({})),
    }
  }),
  CardElement: () => <div data-testid="card-element">Card Element</div>,
}));

// Mock react-i18next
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

// Mock react-google-recaptcha
vi.mock('react-google-recaptcha', () => {
  return function MockReCAPTCHA({ onChange }) {
    return (
      <div 
        data-testid="recaptcha"
        onClick={() => onChange && onChange('mock-recaptcha-token')}
      >
        Mock reCAPTCHA
      </div>
    );
  };
});

// Mock fetch for API calls
global.fetch = vi.fn();

// Mock environment variables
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

describe('DonationForm', () => {
  test('renders donation form with all elements', () => {
    render(<DonationForm />);
    
    // Check for payment tabs
    expect(screen.getByText('Card / Wallet')).toBeInTheDocument();
    expect(screen.getByText('Patron')).toBeInTheDocument();
    expect(screen.getByText('Monobank')).toBeInTheDocument();
    expect(screen.getByText('IBAN')).toBeInTheDocument();
    expect(screen.getByText('Crypto')).toBeInTheDocument();
    
    // Check for amount buttons
    expect(screen.getByText('$5')).toBeInTheDocument();
    expect(screen.getByText('$10')).toBeInTheDocument();
    expect(screen.getByText('$25')).toBeInTheDocument();
    expect(screen.getByText('$50')).toBeInTheDocument();
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.getByText('Other')).toBeInTheDocument();
    
    // Check for donation type buttons
    expect(screen.getByText('One time')).toBeInTheDocument();
    expect(screen.getByText('Monthly ♥')).toBeInTheDocument();
    
    // Check for form inputs
    expect(screen.getByPlaceholderText('Name and Surname')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    
    // Check for submit button
    expect(screen.getByText('DONATE NOW')).toBeInTheDocument();
  });

  test('allows amount selection', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    const amount25Button = screen.getByText('$25');
    const amount50Button = screen.getByText('$50');
    
    // Default selection should be $25
    expect(amount25Button).toHaveClass('active');
    
    // Click $50
    await user.click(amount50Button);
    expect(amount50Button).toHaveClass('active');
    expect(amount25Button).not.toHaveClass('active');
  });

  test('allows custom amount input', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    // Click "Other" button
    const otherButton = screen.getByText('Other');
    await user.click(otherButton);
    
    // Custom amount input should appear
    const customInput = screen.getByPlaceholderText('Enter amount');
    expect(customInput).toBeInTheDocument();
    
    // Type custom amount
    await user.type(customInput, '75');
    expect(customInput).toHaveValue('75');
  });

  test('validates custom amount input', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    // Click "Other" button
    const otherButton = screen.getByText('Other');
    await user.click(otherButton);
    
    const customInput = screen.getByPlaceholderText('Enter amount');
    
    // Test invalid characters are filtered
    await user.type(customInput, 'abc123.45def');
    expect(customInput).toHaveValue('123.45');
    
    // Test multiple decimal points
    await user.clear(customInput);
    await user.type(customInput, '12.34.56');
    expect(customInput).toHaveValue('12.34');
  });

  test('toggles between one-time and monthly donations', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    const oneTimeButton = screen.getByText('One time');
    const monthlyButton = screen.getByText('Monthly ♥');
    
    // Default should be one-time
    expect(oneTimeButton).toHaveClass('active');
    
    // Click monthly
    await user.click(monthlyButton);
    expect(monthlyButton).toHaveClass('active');
    expect(oneTimeButton).not.toHaveClass('active');
  });

  test('validates required fields', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    const submitButton = screen.getByText('DONATE NOW');
    
    // Try to submit without filling required fields
    await user.click(submitButton);
    
    // Should show validation error
    await waitFor(() => {
      expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    });
  });

  test('validates email format', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    const termsCheckbox = screen.getByRole('checkbox');
    const submitButton = screen.getByText('DONATE NOW');
    
    // Fill form with invalid email
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'invalid-email');
    await user.click(termsCheckbox);
    
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email.')).toBeInTheDocument();
    });
  });

  test('requires terms agreement', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    const submitButton = screen.getByText('DONATE NOW');
    
    // Fill form but don't check terms
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('You must agree to the terms to give.')).toBeInTheDocument();
    });
  });

  test('switches between payment methods', async () => {
    const user = userEvent.setup();
    render(<DonationForm />);
    
    // Default should show card form
    expect(screen.getByTestId('card-element')).toBeInTheDocument();
    
    // Switch to Patron
    const patronTab = screen.getByText('Patron');
    await user.click(patronTab);
    
    // Should show Patron payment info
    expect(screen.getByText('Patron Payment')).toBeInTheDocument();
    expect(screen.queryByTestId('card-element')).not.toBeInTheDocument();
  });

  test('handles successful form submission', async () => {
    const user = userEvent.setup();
    
    // Mock successful API response
    fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
    });
    
    render(<DonationForm />);
    
    // Fill out form
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    const termsCheckbox = screen.getByRole('checkbox');
    const submitButton = screen.getByText('DONATE NOW');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.click(termsCheckbox);
    
    // Submit form
    await user.click(submitButton);
    
    // Should show processing state
    await waitFor(() => {
      expect(screen.getByText('Processing...')).toBeInTheDocument();
    });
  });

  test('handles API errors gracefully', async () => {
    const user = userEvent.setup();
    
    // Mock API error
    fetch.mockRejectedValueOnce(new Error('Network error'));
    
    render(<DonationForm />);
    
    // Fill out form
    const nameInput = screen.getByPlaceholderText('Name and Surname');
    const emailInput = screen.getByPlaceholderText('Email');
    const termsCheckbox = screen.getByRole('checkbox');
    const submitButton = screen.getByText('DONATE NOW');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.click(termsCheckbox);
    
    await user.click(submitButton);
    
    // Should show error message
    await waitFor(() => {
      expect(screen.getByText(/An error occurred/)).toBeInTheDocument();
    });
  });

  test('handles missing Stripe configuration', () => {
    // Remove Stripe key
    process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY = '';
    
    render(<DonationForm />);
    
    expect(screen.getByText('Payment system is not available. Please check your configuration.')).toBeInTheDocument();
  });

  test('shows reCAPTCHA when configured', () => {
    render(<DonationForm />);
    
    // reCAPTCHA should be present when key is configured
    expect(screen.getByTestId('recaptcha')).toBeInTheDocument();
  });

  test('hides reCAPTCHA when not configured', () => {
    process.env.REACT_APP_RECAPTCHA_SITE_KEY = '';
    
    render(<DonationForm />);
    
    // reCAPTCHA should not be present
    expect(screen.queryByTestId('recaptcha')).not.toBeInTheDocument();
  });

  test('initializes amount from URL parameters', () => {
    // Mock URL search params
    delete window.location;
    window.location = { search: '?amount=75' };
    
    render(<DonationForm />);
    
    // Should select "Other" and show custom amount
    expect(screen.getByText('Other')).toHaveClass('active');
    
    // Custom input should appear with the URL amount
    const customInput = screen.getByPlaceholderText('Enter amount');
    expect(customInput).toHaveValue('75');
  });

  test('accessibility features work correctly', () => {
    render(<DonationForm />);
    
    // Check ARIA labels
    expect(screen.getByLabelText('Select donation amount')).toBeInTheDocument();
    expect(screen.getByLabelText('Select donation frequency')).toBeInTheDocument();
    expect(screen.getByLabelText('Full name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    
    // Check role attributes
    expect(screen.getByRole('radiogroup', { name: 'Select donation amount' })).toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Select donation frequency' })).toBeInTheDocument();
  });
});