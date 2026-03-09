const mongoose = require('mongoose');

const DeviceHistorySchema = new mongoose.Schema({
  deviceDescription: {
    type: String,
    required: true,
    trim: true
  },
  deviceType: {
    type: String,
    required: true
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: true
  },
  hazards: [{
    type: String
  }],
  location: {
    latitude: Number,
    longitude: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
DeviceHistorySchema.index({ createdAt: -1 });
DeviceHistorySchema.index({ riskLevel: 1 });

module.exports = mongoose.model('DeviceHistory', DeviceHistorySchema);
