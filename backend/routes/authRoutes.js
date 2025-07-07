import express from 'express';
import * as authController from '../controllers/authController.js';
import { validate } from '../middleware/index.js';
import { 
  registerValidationSchema, 
  loginValidationSchema, 
  forgotPasswordValidationSchema, 
  resetPasswordValidationSchema,
} from '../validations/authValidationSchema.js';

const router = express.Router();

router.post(
  '/register', 
  validate({ body: registerValidationSchema }), 
  authController.register
);

router.get('/verify-email/:token', authController.verifyEmail);

router.post(
  '/login', 
  validate({ body: loginValidationSchema }), 
  authController.login
);

router.post(
  '/forgot-password', 
  validate({ body: forgotPasswordValidationSchema }), 
  authController.forgotPassword
);

router.patch(
  '/reset-password/:token', 
  validate({ body: resetPasswordValidationSchema }), 
  authController.resetPassword
);

// New verification routes
router.post('/generate-verification', authController.generateVerificationCode);
router.post('/resend-verification', authController.resendVerificationCode);

export default router;

