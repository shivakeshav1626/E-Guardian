const mongoose = require('mongoose');

/**
 * Connect to MongoDB database
 */
async function connectDB() {
  try {
    if (!process.env.MONGODB_URI) {
      console.log('ℹ️  MongoDB URI not configured - running without database');
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log('✅ MongoDB connected successfully');

  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('ℹ️  Continuing without database...');
  }
}

// Handle connection events
mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB error:', err);
});

module.exports = connectDB;
