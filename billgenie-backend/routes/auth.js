const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');

// Signup route
router.post('/signup', [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  body('phone')
    .isMobilePhone()
    .withMessage('Valid phone number is required'),
  body('businessName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Business name must be between 2 and 100 characters'),
  body('businessType')
    .optional()
    .isIn(['kirana', 'clinic', 'salon', 'coaching', 'wholesale', 'retail', 'restaurant', 'other'])
    .withMessage('Invalid business type'),
  body('gstin')
    .optional({ checkFalsy: true })
    .isLength({ min: 15, max: 15 })
    .withMessage('GSTIN must be exactly 15 characters')
], authController.signup);

// Login route
router.post('/login', [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
], authController.login);

// Send password reset OTP
router.post('/forgot-password', [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required')
], authController.sendPasswordResetOTP);

// Reset password
router.post('/reset-password', [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),
  body('otp')
    .isLength({ min: 6, max: 6 })
    .isNumeric()
    .withMessage('OTP must be 6 digits'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters long')
], authController.resetPassword);

// Send login OTP
router.post('/send-login-otp', [
  body('phone')
    .isMobilePhone()
    .withMessage('Valid phone number is required')
], authController.sendLoginOTP);

// Verify login OTP
router.post('/verify-otp', [
  body('phone')
    .isMobilePhone()
    .withMessage('Valid phone number is required'),
  body('otp')
    .isLength({ min: 6, max: 6 })
    .isNumeric()
    .withMessage('OTP must be 6 digits')
], authController.verifyLoginOTP);

// Get current user info
router.get('/me', require('../middleware/auth').authenticate, authController.getMe);

module.exports = router;
