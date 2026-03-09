const { validationResult } = require('express-validator');
const aiService = require('../services/aiService');
const mapsService = require('../services/mapsService');
const DeviceHistory = require('../models/DeviceHistory');

/**
 * Analyze device and generate disposal instructions
 * POST /api/device/analyze
 */
exports.analyzeDevice = async (req, res, next) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { deviceDescription, location } = req.body;

    console.log('📱 Analyzing device:', deviceDescription);

    // Step 1: Get AI analysis
    const aiAnalysis = await aiService.analyzeDevice(deviceDescription);

    // Step 2: Get recycling centers if location provided
    let recyclingCenters = [];
    if (location && location.latitude && location.longitude) {
      console.log('📍 Fetching recycling centers near:', location);
      recyclingCenters = await mapsService.findRecyclingCenters(
        location.latitude,
        location.longitude
      );
    }

    // Step 3: Construct response
    const response = {
      success: true,
      data: {
        deviceType: aiAnalysis.deviceType,
        riskLevel: aiAnalysis.riskLevel,
        hazards: aiAnalysis.hazards,
        disposalSteps: aiAnalysis.disposalSteps,
        environmentalImpact: aiAnalysis.environmentalImpact,
        recyclingCenters: recyclingCenters,
        analyzedAt: new Date().toISOString()
      }
    };

    // Step 4: Save to database (optional)
    if (process.env.MONGODB_URI) {
      try {
        await DeviceHistory.create({
          deviceDescription,
          deviceType: aiAnalysis.deviceType,
          riskLevel: aiAnalysis.riskLevel,
          hazards: aiAnalysis.hazards,
          location: location || null
        });
      } catch (dbError) {
        console.error('Database save error:', dbError);
        // Don't fail the request if DB save fails
      }
    }

    res.status(200).json(response);

  } catch (error) {
    console.error('Device analysis error:', error);
    next(error);
  }
};

/**
 * Get device disposal history
 * GET /api/device/history
 */
exports.getHistory = async (req, res, next) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.status(200).json({
        success: true,
        data: [],
        message: 'History feature requires MongoDB configuration'
      });
    }

    const history = await DeviceHistory.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      data: history
    });

  } catch (error) {
    console.error('History fetch error:', error);
    next(error);
  }
};
