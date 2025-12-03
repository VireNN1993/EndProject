import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { passwordResetAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import { FaLock, FaEnvelope, FaSpinner, FaCheckCircle } from 'react-icons/fa';
import './PasswordReset.css';

const PasswordReset = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { success, error } = useToast();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await passwordResetAPI.request(email);
      if (response.data.success) {
        setRequestSent(true);
        success('Password reset link sent to your email');
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      error('Passwords do not match');
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      error('Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character');
      return;
    }

    setLoading(true);

    try {
      const response = await passwordResetAPI.reset(token, newPassword);
      if (response.data.success) {
        success('Password reset successfully! Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (token) {
    return (
      <div className="password-reset-page">
        <div className="password-reset-container">
          <div className="password-reset-card">
            <div className="password-reset-header">
              <FaLock className="reset-icon" />
              <h1>Reset Password</h1>
              <p>Enter your new password</p>
            </div>

            <form onSubmit={handleReset} className="password-reset-form">
              <div className="form-group">
                <label htmlFor="newPassword" className="form-label">
                  <FaLock className="input-icon" /> New Password
                </label>
                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="form-input"
                  placeholder="Enter new password"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  <FaLock className="input-icon" /> Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-input"
                  placeholder="Confirm new password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FaSpinner className="spinner" /> Resetting...
                  </>
                ) : (
                  <>
                    <FaCheckCircle /> Reset Password
                  </>
                )}
              </button>
            </form>

            <p className="back-link">
              <Link to="/login">Back to Login</Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="password-reset-page">
      <div className="password-reset-container">
        <div className="password-reset-card">
          <div className="password-reset-header">
            <FaLock className="reset-icon" />
            <h1>Forgot Password?</h1>
            <p>Enter your email to receive a password reset link</p>
          </div>

          {requestSent ? (
            <div className="request-sent">
              <FaCheckCircle className="success-icon" />
              <h2>Check Your Email</h2>
              <p>We've sent a password reset link to <strong>{email}</strong></p>
              <p className="note">Please check your inbox and follow the instructions.</p>
              <Link to="/login" className="btn btn-primary">
                Back to Login
              </Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleRequestReset} className="password-reset-form">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <FaEnvelope className="input-icon" /> Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <FaSpinner className="spinner" /> Sending...
                    </>
                  ) : (
                    <>
                      <FaEnvelope /> Send Reset Link
                    </>
                  )}
                </button>
              </form>

              <p className="back-link">
                <Link to="/login">Back to Login</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PasswordReset;

