import React, { useState } from "react";
import { useNavigate, Link, useLocation, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import { User } from "../types";
import api from '../api';
import SignUp from "./SignUp";

interface SignInProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const SignIn: React.FC<SignInProps> = ({ setUser }) => {
  const location = useLocation();
  const prefillEmail = (location.state && (location.state as any).email) || "";
  const [email, setEmail] = useState(prefillEmail);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const navigate = useNavigate();

  const handleGetOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otpLoading) return;
    if (otpSent && resendTimer > 0) return;
    setOtpLoading(true);
    try {
  await api.post('/auth/send-otp', { email });
      setOtpSent(true);
      setResendTimer(30);
      alert('OTP sent to your email. Please check your inbox.');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setOtpLoading(false);
    }
  };

  React.useEffect(() => {
    let interval: any;
    if (otpSent && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((t) => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, resendTimer]);

  const [otpError, setOtpError] = useState("");
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");
    if (email && otp) {
      try {
        const res = await api.post('/auth/login', { email, otp });
        setUser(res.data.user);
        localStorage.setItem('token', res.data.token);
        navigate('/dashboard');
      } catch (err: any) {
        setOtpError(err.response?.data?.message || 'Login failed');
      }
    }
  };

  return (
    <div>
      {/* Logo at top left */}
      <div style={{ position: 'absolute', top: 24, left: 24, zIndex: 10 }}>
  <img src="/logo.png" alt="Logo" style={{ width: 100, height: 100, objectFit: 'contain', background: 'transparent', border: 'none', borderRadius: 0, boxShadow: 'none', mixBlendMode: 'multiply' }} />
      </div>
      <div className="container-fluid min-vh-100 d-flex align-items-center p-0">
        <div className="row w-100 h-100 flex-grow-1">
          <div className="col-md-6 d-flex align-items-center justify-content-center p-0" style={{height: '100vh'}}>
            <div className="card p-4 shadow w-100" style={{ maxWidth: 400 }}>
              <h2 className="mb-3">Sign In</h2>
              <div className="mb-4" style={{ fontSize: '1rem', color: '#555', fontWeight: 400 }}>
                Please login to continue to your account.
              </div>
              <form onSubmit={otpSent ? handleLogin : handleGetOtp}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={otpSent}
                  />
                  {otpSent && (
                    <div className="form-text text-success">OTP sent to your email. Please enter it below.</div>
                  )}
                </div>
                {!otpSent ? (
                  <button type="submit" className="btn btn-primary w-100" disabled={otpLoading}>
                    {otpLoading ? 'Sending OTP...' : 'Get OTP'}
                  </button>
                ) : (
                  <>
                    <div className="mb-3">
                      <label className="form-label">OTP</label>
                      <input
                        type="text"
                        className="form-control"
                        value={otp}
                        onChange={e => setOtp(e.target.value)}
                        required
                      />
                      {otpError && (
                        <div className="text-danger small mt-1">{otpError}</div>
                      )}
                      <div className="mt-2">
                        <button
                          type="button"
                          className="btn btn-link p-0"
                          onClick={() => handleGetOtp()}
                          disabled={resendTimer > 0 || otpLoading}
                        >
                          {otpLoading ? 'Sending OTP...' : resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
                        </button>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                      Sign In
                    </button>
                  </>
                )}
              </form>
              <div className="text-center mt-3">
                <span>Need an account? </span>
                <button
                  type="button"
                  className="btn btn-link p-0 text-primary"
                  onClick={() => navigate('/signup')}
                >
                  Create one
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light" style={{height: '100vh', overflow: 'hidden', padding: '1%'}}>
            <div style={{width: '100%', height: '100%', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 0 16px rgba(0,0,0,0.08)'}}>
              <img src="/imp11.png" alt="Sign In Visual" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '40px' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
