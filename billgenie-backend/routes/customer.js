const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

// Controller import
const customerController = require('../controllers/customerController');

// 🧾 Get all customers
router.get('/', customerController.getAll);

// ➕ Create new customer
router.post(
  '/',
  [
    body('name')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be between 2 and 100 characters'),

    body('phone')
      .isMobilePhone()
      .withMessage('Valid phone number is required'),

    body('email')
      .optional({ checkFalsy: true })
      .isEmail()
      .normalizeEmail()
      .withMessage('Valid email is required'),

    body('gstin')
      .optional({ checkFalsy: true })
      .isLength({ min: 15, max: 15 })
      .withMessage('GSTIN must be exactly 15 characters'),

    body('address.city')
      .trim()
      .notEmpty()
      .withMessage('City is required'),

    body('address.state')
      .trim()
      .notEmpty()
      .withMessage('State is required'),

    body('address.pincode')
      .matches(/^[1-9][0-9]{5}$/)
      .withMessage('Valid pincode is required'),

    body('address.country')
      .optional()
      .trim()
      .isLength({ max: 50 })
      .withMessage('Country must be less than 50 characters'),

    body('creditLimit')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Credit limit must be a positive number'),
  ],
  customerController.create
);

module.exports = router;
