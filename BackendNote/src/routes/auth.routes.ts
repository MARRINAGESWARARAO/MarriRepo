

import { Router } from 'express';
import { signUp, signIn, verifyOtpAndCreateUser, sendOtpForLogin, googleSignUp } from '../controllers/auth.controller';

const router = Router();

// POST /api/auth/signup
router.post('/signup', signUp);


// POST /api/auth/verify-otp
router.post('/verify-otp', verifyOtpAndCreateUser);


// POST /api/auth/google-signup
router.post('/google-signup', googleSignUp);


// POST /api/auth/send-otp (for login)
router.post('/send-otp', sendOtpForLogin);

// POST /api/auth/login
router.post('/login', signIn);

export default router;
