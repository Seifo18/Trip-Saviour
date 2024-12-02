import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './forgotPassword.css'; // Ensure correct styles

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleEmailSubmit = async (e) => {
    e.preventDefault();

    try {
      // Make an actual API call to send OTP
      const response = await axios.post('http://localhost:3002/api/send-otp', { email });

      if (response.data.success) {
        setSuccess('OTP has been sent to your email.');
        setError('');

        // Redirect to OTP Verification page, passing the email as state
        navigate('/otp-verification', { state: { email } });
      } else {
        setError(response.data.message || 'Failed to send OTP.');
        setSuccess('');
      }
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
      setSuccess('');
    }
  };

  return (
    <div className="center-container">
      <div className="form-container">
        <div className="logo-container">Forgot Password</div>

        <form className="form" onSubmit={handleEmailSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="form-submit-btn" type="submit">
            Send Email
          </button>
        </form>

        {error && <p style={{ color: '#e63946', fontWeight: '500' }}>{error}</p>}
        {success && <p style={{ color: '#2a9d8f', fontWeight: '500' }}>{success}</p>}

        <p className="signup-link">
          Don't have an account?
          <a href="#" className="signup-link link">
            {' '}
            Sign up now
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
