const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/chat_app');
    console.log(' connected to db');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
};

module.exports = connectDB;