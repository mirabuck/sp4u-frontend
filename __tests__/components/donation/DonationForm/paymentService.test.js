// FILE: apps/frontend/src/components/donation/DonationForm/__tests__/paymentService.test.js

import { vi } from 'vitest';
import { paymentService, ErrorMessages } from '../../../../src/components/donation/DonationForm/utils/paymentService';

// Mock environment variables
const originalEnv = process.env;
beforeEach(() => {
  process.env = {
    ...originalEnv,
    REACT_APP_RECAPTCHA_SITE_KEY: 'mock_recaptcha_key',
  };
});

afterEach(() => {
  process.env = originalEnv;
});

// Mock fetch
global.fetch = vi.fn();

describe('paymentService', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('validateForm', () => {
    const validState = {
      name: 'John Doe',
      email: 'john@example.com',
      agreedToTerms: true,
      recaptchaToken: 'mock-token',
      selectedAmount: 25,
      customAmount: '',
    };

    test('returns null for valid form', () => {
      const result = paymentService.validateForm(validState);
      expect(result).toBeNull();
    });

    test('validates required name', () => {
      const state = { ...validState, name: '' };
      const result = paymentService.validateForm(state);
      expect(result).toBe(ErrorMessages.MISSING_NAME);
    });

    test('validates name with only whitespace', () => {
      const state = { ...validState, name: '   ' };
      const result = paymentService.validateForm(state);
      expect(result).toBe(ErrorMessages.MISSING_NAME);
    });

    test('validates email format', () => {
      const invalidEmails = [
        'invalid-email',
        'test@',
        '@example.com',
        'test.example.com',
        '',
      ];

      invalidEmails.forEach(email => {
        const state = { ...validState, email };
        const result = paymentService.validateForm(state);
        expect(result).toBe(ErrorMessages.INVALID_EMAIL);
      });
    });

    test('accepts valid email formats', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'test+tag@example.org',
        'user123@test-domain.com',
      ];

      validEmails.forEach(email => {
        const state = { ...validState, email };
        const result = paymentService.validateForm(state);
        expect(result).toBeNull();
      });
    });

    test('validates predefined amount', () => {
      const state = { ...validState, selectedAmount: 50 };
      const result = paymentService.validateForm(state);
      expect(result).toBeNull();
    });

    test('validates custom amount', () => {
      const state = { 
        ...validState, 
        selectedAmount: 'other', 
        customAmount: '75.50' 
      };
      const result = paymentService.validateForm(state);
      expect(result).toBeNull();
    });

    test('rejects invalid amounts', () => {
      const invalidAmounts = [
        { selectedAmount: 0, customAmount: '' },
        { selectedAmount: 'other', customAmount: '0' },
        { selectedAmount: 'other', customAmount: '' },
        { selectedAmount: 'other', customAmount: 'invalid' },
        { selectedAmount: 'other', customAmount: '-5' },
      ];

      invalidAmounts.forEach(({ selectedAmount, customAmount }) => {
        const state = { ...validState, selectedAmount, customAmount };
        const result = paymentService.validateForm(state);
        expect(result).toBe(ErrorMessages.INVALID_AMOUNT);
      });
    });

    test('validates terms agreement', () => {
      const state = { ...validState, agreedToTerms: false };
      const result = paymentService.validateForm(state);
      expect(result).toBe(ErrorMessages.TERMS_NOT_ACCEPTED);
    });

    test('validates reCAPTCHA when configured', () => {
      const state = { ...validState, recaptchaToken: null };
      const result = paymentService.validateForm(state);
      expect(result).toBe(ErrorMessages.MISSING_CAPTCHA);
    });

    test('skips reCAPTCHA validation when not configured', () => {
      process.env.REACT_APP_RECAPTCHA_SITE_KEY = '';
      const state = { ...validState, recaptchaToken: null };
      const result = paymentService.validateForm(state);
      expect(result).toBeNull();
    });

    test('skips reCAPTCHA validation when key is dummy', () => {
      process.env.REACT_APP_RECAPTCHA_SITE_KEY = 'dummy';
      const state = { ...validState, recaptchaToken: null };
      const result = paymentService.validateForm(state);
      expect(result).toBeNull();
    });
  });

  describe('processStripePayment', () => {
    const mockStripe = {
      confirmCardPayment: vi.fn(),
    };

    const mockElements = {
      getElement: vi.fn(() => ({})),
    };

    const validState = {
      name: 'John Doe',
      email: 'john@example.com',
      isMonthly: false,
      recaptchaToken: 'mock-token',
      selectedAmount: 25,
      customAmount: '',
    };

    beforeEach(() => {
      mockStripe.confirmCardPayment.mockClear();
      mockElements.getElement.mockClear();
    });

    test('throws error when Stripe is not available', async () => {
      await expect(
        paymentService.processStripePayment({
          state: validState,
          stripe: null,
          elements: mockElements,
        })
      ).rejects.toThrow(ErrorMessages.STRIPE_NOT_READY);
    });

    test('throws error when Elements is not available', async () => {
      await expect(
        paymentService.processStripePayment({
          state: validState,
          stripe: mockStripe,
          elements: null,
        })
      ).rejects.toThrow(ErrorMessages.STRIPE_NOT_READY);
    });

    test('creates payment intent with correct data', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
      });

      mockStripe.confirmCardPayment.mockResolvedValueOnce({
        error: null,
        paymentIntent: { id: 'pi_test_123' },
      });

      await paymentService.processStripePayment({
        state: validState,
        stripe: mockStripe,
        elements: mockElements,
      });

      expect(fetch).toHaveBeenCalledWith('/api/payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 2500, // $25 in cents
          email: 'john@example.com',
          name: 'John Doe',
          monthly: false,
          recaptchaToken: 'mock-token',
        }),
      });
    });

    test('handles custom amount correctly', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
      });

      mockStripe.confirmCardPayment.mockResolvedValueOnce({
        error: null,
        paymentIntent: { id: 'pi_test_123' },
      });

      const customAmountState = {
        ...validState,
        selectedAmount: 'other',
        customAmount: '75.50',
      };

      await paymentService.processStripePayment({
        state: customAmountState,
        stripe: mockStripe,
        elements: mockElements,
      });

      expect(fetch).toHaveBeenCalledWith('/api/payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 7550, // $75.50 in cents
          email: 'john@example.com',
          name: 'John Doe',
          monthly: false,
          recaptchaToken: 'mock-token',
        }),
      });
    });

    test('confirms payment with Stripe', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
      });

      mockStripe.confirmCardPayment.mockResolvedValueOnce({
        error: null,
        paymentIntent: { id: 'pi_test_123' },
      });

      await paymentService.processStripePayment({
        state: validState,
        stripe: mockStripe,
        elements: mockElements,
      });

      expect(mockStripe.confirmCardPayment).toHaveBeenCalledWith(
        'pi_test_client_secret',
        {
          payment_method: {
            card: {},
            billing_details: {
              name: 'John Doe',
              email: 'john@example.com',
            },
          },
        }
      );
    });

    test('handles API errors', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        json: () => Promise.resolve({ message: 'API Error' }),
      });

      await expect(
        paymentService.processStripePayment({
          state: validState,
          stripe: mockStripe,
          elements: mockElements,
        })
      ).rejects.toThrow('API Error');
    });

    test('handles Stripe payment errors', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ clientSecret: 'pi_test_client_secret' }),
      });

      mockStripe.confirmCardPayment.mockResolvedValueOnce({
        error: { message: 'Your card was declined.' },
      });

      await expect(
        paymentService.processStripePayment({
          state: validState,
          stripe: mockStripe,
          elements: mockElements,
        })
      ).rejects.toThrow('Your card was declined.');
    });

    test('handles network errors', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(
        paymentService.processStripePayment({
          state: validState,
          stripe: mockStripe,
          elements: mockElements,
        })
      ).rejects.toThrow('Network error');
    });
  });
});