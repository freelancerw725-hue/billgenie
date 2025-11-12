const express = require('express');
const { body, query } = require('express-validator');
const router = express.Router();

const invoiceController = require('../controllers/invoiceController');

// 🧾 Get all invoices (with filters & pagination)
router.get(
  '/',
  [
    query('status')
      .optional()
      .isIn(['draft', 'sent', 'paid', 'overdue', 'cancelled'])
      .withMessage('Invalid status'),

    query('customerId')
      .optional()
      .isMongoId()
      .withMessage('Invalid customer ID'),

    query('fromDate')
      .optional()
      .isISO8601()
      .withMessage('Invalid from date'),

    query('toDate')
      .optional()
      .isISO8601()
      .withMessage('Invalid to date'),

    query('branchId')
      .optional()
      .isMongoId()
      .withMessage('Invalid branch ID'),

    query('page')
      .optional()
      .isInt({ min: 1 })
      .toInt()
      .withMessage('Page must be a positive integer'),

    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .toInt()
      .withMessage('Limit must be between 1 and 100'),
  ],
  invoiceController.getAll
);

// ➕ Create invoice
router.post(
  '/',
  [
    body('customerId')
      .isMongoId()
      .withMessage('Valid customer ID is required'),

    body('items')
      .isArray({ min: 1 })
      .withMessage('At least one item is required'),

    body('items.*.name')
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage('Item name must be between 1 and 200 characters'),

    body('items.*.quantity')
      .isFloat({ min: 0.01 })
      .withMessage('Quantity must be greater than 0'),

    body('items.*.unitPrice')
      .isFloat({ min: 0 })
      .withMessage('Unit price must be non-negative'),

    body('items.*.taxRate')
      .isFloat({ min: 0, max: 28 })
      .withMessage('Tax rate must be between 0 and 28'),

    body('dueDate')
      .isISO8601()
      .withMessage('Valid due date is required'),

    body('locale')
      .optional()
      .isIn(['en', 'hi', 'bho'])
      .withMessage('Invalid locale'),
  ],
  invoiceController.create
);

// 🧾 Get invoice by ID
router.get('/:id', invoiceController.getById);

// ✏️ Update invoice
router.put(
  '/:id',
  [
    body('customerId')
      .optional()
      .isMongoId()
      .withMessage('Valid customer ID is required'),

    body('items')
      .optional()
      .isArray({ min: 1 })
      .withMessage('At least one item is required'),

    body('items.*.name')
      .optional()
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage('Item name must be between 1 and 200 characters'),

    body('items.*.quantity')
      .optional()
      .isFloat({ min: 0.01 })
      .withMessage('Quantity must be greater than 0'),

    body('items.*.unitPrice')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Unit price must be non-negative'),

    body('items.*.taxRate')
      .optional()
      .isFloat({ min: 0, max: 28 })
      .withMessage('Tax rate must be between 0 and 28'),

    body('dueDate')
      .optional()
      .isISO8601()
      .withMessage('Valid due date is required'),

    body('status')
      .optional()
      .isIn(['draft', 'sent', 'paid', 'overdue', 'cancelled'])
      .withMessage('Invalid status'),
  ],
  invoiceController.update
);

// ❌ Delete invoice
router.delete('/:id', invoiceController.delete);

// 📤 Send invoice (WhatsApp, email, SMS)
router.post(
  '/:id/send',
  [
    body('channel')
      .isIn(['whatsapp', 'email', 'sms'])
      .withMessage('Channel must be whatsapp, email, or sms'),

    body('message')
      .optional({ checkFalsy: true })
      .trim()
      .isLength({ max: 500 })
      .withMessage('Message must be less than 500 characters'),
  ],
  invoiceController.send
);

// 📄 Get invoice PDF
router.get('/:id/pdf', invoiceController.getPDF);

module.exports = router;
