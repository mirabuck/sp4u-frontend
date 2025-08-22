// FILE: apps/frontend/src/components/donation/DonationForm/__tests__/AmountSelector.test.jsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { AmountSelector } from '../../../../src/components/donation/DonationForm/components/AmountSelector';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => {
      const translations = {
        'amountSelector.label': 'Select donation amount',
        'amountSelector.currencySymbol': '$',
        'amountSelector.other': 'Other',
        'amountSelector.customPlaceholder': 'Enter amount',
        'amountSelector.customAriaLabel': 'Custom donation amount',
      };
      return translations[key] || key;
    },
  }),
}));

describe('AmountSelector', () => {
  const defaultProps = {
    selectedAmount: 25,
    customAmount: '',
    onAmountSelect: vi.fn(),
    onCustomAmountChange: vi.fn(),
    predefinedAmounts: [5, 10, 25, 50, 100],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders all predefined amount buttons', () => {
    render(<AmountSelector {...defaultProps} />);
    
    expect(screen.getByText('$5')).toBeInTheDocument();
    expect(screen.getByText('$10')).toBeInTheDocument();
    expect(screen.getByText('$25')).toBeInTheDocument();
    expect(screen.getByText('$50')).toBeInTheDocument();
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.getByText('Other')).toBeInTheDocument();
  });

  test('shows selected amount as active', () => {
    render(<AmountSelector {...defaultProps} selectedAmount={50} />);
    
    const amount50Button = screen.getByText('$50');
    expect(amount50Button).toHaveClass('active');
    
    const amount25Button = screen.getByText('$25');
    expect(amount25Button).not.toHaveClass('active');
  });

  test('calls onAmountSelect when amount button is clicked', async () => {
    const user = userEvent.setup();
    const onAmountSelect = vi.fn();
    
    render(<AmountSelector {...defaultProps} onAmountSelect={onAmountSelect} />);
    
    const amount50Button = screen.getByText('$50');
    await user.click(amount50Button);
    
    expect(onAmountSelect).toHaveBeenCalledWith(50);
  });

  test('shows custom input when "Other" is selected', () => {
    render(<AmountSelector {...defaultProps} selectedAmount="other" />);
    
    const customInput = screen.getByPlaceholderText('Enter amount');
    expect(customInput).toBeInTheDocument();
  });

  test('hides custom input when predefined amount is selected', () => {
    render(<AmountSelector {...defaultProps} selectedAmount={25} />);
    
    const customInput = screen.queryByPlaceholderText('Enter amount');
    expect(customInput).not.toBeInTheDocument();
  });

  test('calls onCustomAmountChange when custom input changes', async () => {
    const user = userEvent.setup();
    const onCustomAmountChange = vi.fn();
    
    render(
      <AmountSelector 
        {...defaultProps} 
        selectedAmount="other" 
        onCustomAmountChange={onCustomAmountChange}
      />
    );
    
    const customInput = screen.getByPlaceholderText('Enter amount');
    await user.type(customInput, '75');
    
    expect(onCustomAmountChange).toHaveBeenCalledWith('75');
  });

  test('has proper accessibility attributes', () => {
    render(<AmountSelector {...defaultProps} />);
    
    // Check radiogroup
    const radioGroup = screen.getByRole('radiogroup');
    expect(radioGroup).toHaveAttribute('aria-label', 'Select donation amount');
    
    // Check radio buttons
    const amount25Button = screen.getByText('$25');
    expect(amount25Button).toHaveAttribute('role', 'radio');
    expect(amount25Button).toHaveAttribute('aria-checked', 'true');
    
    const amount50Button = screen.getByText('$50');
    expect(amount50Button).toHaveAttribute('aria-checked', 'false');
  });

  test('custom input has proper accessibility attributes', () => {
    render(<AmountSelector {...defaultProps} selectedAmount="other" />);
    
    const customInput = screen.getByPlaceholderText('Enter amount');
    expect(customInput).toHaveAttribute('aria-label', 'Custom donation amount');
    expect(customInput).toHaveAttribute('inputMode', 'decimal');
    expect(customInput).toHaveAttribute('required');
  });

  test('applies custom className', () => {
    const { container } = render(
      <AmountSelector {...defaultProps} className="custom-class" />
    );
    
    expect(container.firstChild).toHaveClass('amount-selector', 'custom-class');
  });
});