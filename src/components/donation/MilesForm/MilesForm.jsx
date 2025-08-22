import React, { useState } from 'react';
import './MilesForm.css';

/**
 * MilesForm Component
 * 
 * PURPOSE:
 * - Allow users to donate airline miles, hotel points, or credit card points
 * - Integrate with Miles4Migrants or similar service
 * - Provide clear impact messaging for miles donations
 * 
 * FEATURES TO IMPLEMENT:
 * - Airline/hotel program selection
 * - Miles/points amount input with validation
 * - Account information collection
 * - Impact calculation (miles → flights for refugees)
 * - Integration with miles donation service API
 * 
 * CONSIDERATIONS:
 * - Different programs have different transfer requirements
 * - Need to validate account ownership
 * - Show clear impact: X miles = Y flights for refugees
 * - Handle various point/mile currencies
 * - Secure handling of account information
 */

export const MilesForm = () => {
  // State management
  const [selectedProgram, setSelectedProgram] = useState('');
  const [milesAmount, setMilesAmount] = useState('');
  const [accountInfo, setAccountInfo] = useState({
    accountNumber: '',
    accountHolder: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Calculate impact based on miles amount and program
  const calculateImpact = (miles, program) => {
    // TODO: Implement impact calculation
    // Different programs have different mile values
    // Example: 25,000 miles ≈ 1 domestic flight for refugee
    const flightEquivalent = Math.floor(miles / 25000);
    return {
      flights: flightEquivalent,
      people: flightEquivalent,
      estimatedValue: miles * 0.015 // Rough estimate: 1.5 cents per mile
    };
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // TODO: Implement miles donation API call
      // 1. Validate account information
      // 2. Submit to Miles4Migrants or similar service
      // 3. Send confirmation email
      // 4. Redirect to thank you page
      
      console.log('Miles donation submitted:', {
        program: selectedProgram,
        miles: milesAmount,
        account: accountInfo
      });
      
      // Redirect to thank you page
      window.location.href = '/donate/thank-you?type=miles';
      
    } catch (error) {
      console.error('Miles donation failed:', error);
      setErrors({ submit: 'Failed to process miles donation. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const impact = milesAmount ? calculateImpact(parseInt(milesAmount), selectedProgram) : null;

  return (
    <div className="miles-form">
      <div className="miles-form__header">
        <h2>Donate Your Miles & Points</h2>
        <p>Transform your unused travel rewards into life-changing journeys for Ukrainian refugees.</p>
      </div>

      <form onSubmit={handleSubmit} className="miles-form__form">
        {/* Program Selection */}
        <div className="form-group">
          <label htmlFor="program">Select Your Program</label>
          <select
            id="program"
            value={selectedProgram}
            onChange={(e) => setSelectedProgram(e.target.value)}
            required
          >
            <option value="">Choose a program...</option>
            <option value="american-airlines">American Airlines AAdvantage</option>
            <option value="delta">Delta SkyMiles</option>
            <option value="united">United MileagePlus</option>
            <option value="marriott">Marriott Bonvoy</option>
            <option value="hilton">Hilton Honors</option>
            <option value="chase-ultimate">Chase Ultimate Rewards</option>
            <option value="amex-points">American Express Points</option>
            <option value="other">Other Program</option>
          </select>
        </div>

        {/* Miles Amount */}
        <div className="form-group">
          <label htmlFor="miles">Miles/Points Amount</label>
          <input
            type="number"
            id="miles"
            value={milesAmount}
            onChange={(e) => setMilesAmount(e.target.value)}
            placeholder="Enter amount"
            min="1000"
            required
          />
          <small>Minimum donation: 1,000 miles/points</small>
        </div>

        {/* Impact Display */}
        {impact && (
          <div className="impact-preview">
            <h3>Your Impact</h3>
            <div className="impact-stats">
              <div className="impact-stat">
                <span className="number">{impact.flights}</span>
                <span className="label">Flight{impact.flights !== 1 ? 's' : ''} Enabled</span>
              </div>
              <div className="impact-stat">
                <span className="number">{impact.people}</span>
                <span className="label">People Helped</span>
              </div>
              <div className="impact-stat">
                <span className="number">${impact.estimatedValue.toFixed(0)}</span>
                <span className="label">Estimated Value</span>
              </div>
            </div>
          </div>
        )}

        {/* Account Information */}
        <div className="form-group">
          <label htmlFor="accountNumber">Account Number</label>
          <input
            type="text"
            id="accountNumber"
            value={accountInfo.accountNumber}
            onChange={(e) => setAccountInfo({...accountInfo, accountNumber: e.target.value})}
            placeholder="Your frequent flyer/loyalty account number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="accountHolder">Account Holder Name</label>
          <input
            type="text"
            id="accountHolder"
            value={accountInfo.accountHolder}
            onChange={(e) => setAccountInfo({...accountInfo, accountHolder: e.target.value})}
            placeholder="Name on the account"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={accountInfo.email}
            onChange={(e) => setAccountInfo({...accountInfo, email: e.target.value})}
            placeholder="For donation confirmation"
            required
          />
        </div>

        {/* Error Display */}
        {errors.submit && (
          <div className="error-message">{errors.submit}</div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          className="miles-form__submit"
          disabled={isSubmitting || !selectedProgram || !milesAmount}
        >
          {isSubmitting ? 'Processing...' : 'Donate Miles'}
        </button>

        {/* Disclaimer */}
        <div className="miles-form__disclaimer">
          <p><small>
            By submitting this form, you authorize the transfer of your miles/points to Safe Passage 4 Ukraine. 
            This donation is typically processed within 5-10 business days. You will receive a confirmation email 
            once the transfer is complete.
          </small></p>
        </div>
      </form>
    </div>
  );
};

export default MilesForm;