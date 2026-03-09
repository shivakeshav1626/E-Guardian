const express = require('express');
const { body } = require('express-validator');
const deviceController = require('../controllers/deviceController');

const router = express.Router();

/**
 * POST /api/device/analyze
 * Analyze device and provide disposal instructions
 */
router.post(
  '/analyze',
  [
    body('deviceDescription')
      .trim()
      .notEmpty()
      .withMessage('Device description is required')
      .isLength({ min: 3, max: 500 })
      .withMessage('Description must be between 3 and 500 characters'),
    body('location')
      .optional()
      .isObject()
      .withMessage('Location must be an object'),
    body('location.latitude')
      .optional()
      .isFloat({ min: -90, max: 90 })
      .withMessage('Invalid latitude'),
    body('location.longitude')
      .optional()
      .isFloat({ min: -180, max: 180 })
      .withMessage('Invalid longitude')
  ],
  deviceController.analyzeDevice
);

/**
 * GET /api/device/history
 * Get device disposal history (optional - requires MongoDB)
 */
router.get('/history', deviceController.getHistory);

module.exports = router;
