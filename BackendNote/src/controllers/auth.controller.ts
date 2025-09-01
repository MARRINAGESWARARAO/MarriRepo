// Google Sign Up
export const googleSignUp = async (req: Request, res: Response) => {
  try {
    const { email, name, picture } = req.body;
    if (!email || !name) {
      return res.status(400).json({ message: 'Email and name are required' });
    }
    // Check if user exists
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    let userId;
    if ((existing as any[]).length > 0) {
      // User exists, get id
      userId = (existing as any[])[0].id;
    } else {
      // Create user (no dob required for Google sign up)
      const [result] = await db.query(
        'INSERT INTO users (email, name) VALUES (?, ?)',
        [email, name]
      );
      userId = (result as any).insertId;
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'JWT secret not set' });
    }
    const user = { id: userId, email, name };
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Google sign up failed' });
  }
};

import { Request, Response } from 'express';
import { db } from '../config/db';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { generateOtp, validateOtp } from '../utils/otp';
import { sendOtpMail } from '../utils/mailer';

// Sign Up
export const signUp = async (req: Request, res: Response) => {
  try {
    const { email, name, dob } = req.body;
    if (!email || !name || !dob) {
      return res.status(400).json({ message: 'Email, name, and date of birth are required' });
    }
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if ((existing as any[]).length > 0) {
      return res.status(409).json({ message: 'User already exists' });
    }
    const otp = generateOtp(email);
    await sendOtpMail(email, otp);
    res.status(200).json({ message: 'OTP sent to your email' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

export const verifyOtpAndCreateUser = async (req: Request, res: Response) => {
  try {
    const { email, name, dob, otp } = req.body;
    if (!email || !name || !dob || !otp) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if ((existing as any[]).length > 0) {
      return res.status(409).json({ message: 'User already exists' });
    }
    if (!validateOtp(email, otp)) {
      return res.status(401).json({ message: 'Invalid OTP' });
    }
    const [result] = await db.query(
      'INSERT INTO users (email, name, dob) VALUES (?, ?, ?)',
      [email, name, dob]
    );
    const userId = (result as any).insertId;
    const user = { id: userId, email, name, dob };
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'JWT secret not set' });
    }
    const token = jwt.sign({ id: userId, email, name, dob }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Sign up failed' });
  }
};

// Send OTP for Login (existing users)
export const sendOtpForLogin = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if ((existing as any[]).length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    const otp = generateOtp(email);
    await sendOtpMail(email, otp);
    res.status(200).json({ message: 'OTP sent to your email' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

// Sign In
export const signIn = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' });
    }

    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    const user = (rows as any[])[0];
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    // Validate OTP
    if (!validateOtp(email, otp)) {
      return res.status(401).json({ message: 'Invalid OTP' });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'JWT secret not set' });
    }
    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Sign in failed' });
  }
};
