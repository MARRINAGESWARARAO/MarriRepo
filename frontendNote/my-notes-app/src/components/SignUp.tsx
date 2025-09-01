import React, { useState } from "react";
import { GoogleLogin, googleLogout, CredentialResponse } from '@react-oauth/google';
import { decodeGoogleCredential } from '../utils/google';
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";
import { User } from "../types";
import api from '../api';

interface SignUpProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const SignUp: React.FC<SignUpProps> = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [otpLoading, setOtpLoading] = useState(false);
  const navigate = useNavigate();

  const handleGetOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otpLoading) return;
    // Prevent sending OTP if timer is running
    if (otpSent && resendTimer > 0) return;
    setOtpLoading(true);
    try {
      await api.post('/auth/signup', { email, name, dob });
      setOtpSent(true);
      setResendTimer(30);
      alert('OTP sent to your email. Please check your inbox.');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setOtpLoading(false);
    }
  };
  // Timer for resend OTP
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
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");
    try {
      const res = await api.post('/auth/verify-otp', { email, name, dob, otp });
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setOtpError(err.response?.data?.message || 'Signup failed');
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
              <h2 className="mb-3">Sign Up</h2>
              <div className="mb-4" style={{ fontSize: '1rem', color: '#555', fontWeight: 400 }}>
                Sign up to enjoy the feature of HD
              </div>
              <form onSubmit={otpSent ? handleSignUp : handleGetOtp}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Date of Birth</label>
                  <input
                    type="date"
                    className="form-control"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                  />
                </div>

                {!otpSent && (
                  <>
                    <button type="submit" className="btn btn-success w-100 mb-2" disabled={otpLoading}>
                      {otpLoading ? 'Sending OTP...' : 'Get OTP'}
                    </button>
                    <div className="d-flex justify-content-center mb-2">
                      <GoogleLogin
                        onSuccess={async (credentialResponse: CredentialResponse) => {
                          if (!credentialResponse.credential) {
                            alert('Google credential missing');
                            return;
                          }
                          const user = decodeGoogleCredential(credentialResponse.credential);
                          if (!user) {
                            alert('Failed to decode Google credential');
                            return;
                          }
                          try {
                            const res = await api.post('/auth/google-signup', user);
                            setUser(res.data.user);
                            localStorage.setItem('token', res.data.token);
                            navigate('/dashboard');
                          } catch (err: any) {
                            alert(err.response?.data?.message || 'Google sign up failed');
                          }
                        }}
                        onError={() => {
                          alert('Google Sign Up Failed');
                        }}
                        width="100%"
                      />
                    </div>
                  </>
                )}
                {otpSent && (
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
                    <button type="submit" className="btn btn-success w-100">
                      Sign Up
                    </button>
                  </>
                )}
              </form>
              <div className="text-center mt-3">
                <span>Already have an account? </span>
                <button
                  type="button"
                  className="btn btn-link p-0 text-primary"
                  onClick={() => navigate('/signin')}
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
              <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light" style={{height: '100vh', overflow: 'hidden', padding: '1%'}}>
                <div style={{width: '98%', height: '98%', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 0 16px rgba(0,0,0,0.08)'}}>
                  <img src="/imp11.png" alt="Sign Up Visual" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '40px' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;