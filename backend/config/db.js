const mongoose = require('mongoose');

async function connectDB() {
  const mongoUrl = process.env.MONGODB_URI || process.env.MONGO_URL;
  if (!mongoUrl) throw new Error('MONGODB_URI is required to start the API.');
  await mongoose.connect(mongoUrl);
  console.log('MongoDB connected');
}

module.exports = connectDB;
