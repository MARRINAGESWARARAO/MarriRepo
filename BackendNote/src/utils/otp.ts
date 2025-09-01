// Simple in-memory OTP store for demo
const otpStore: { [email: string]: string } = {};

export const generateOtp = (email: string): string => {
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  otpStore[email] = otp;
  setTimeout(() => { delete otpStore[email]; }, 5 * 60 * 1000); // OTP expires in 5 min
  return otp;
};

export const validateOtp = (email: string, otp: string): boolean => {
  return otpStore[email] === otp;
};
