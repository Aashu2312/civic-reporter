const mongoose = require('mongoose');

const connectDB = async () => {
  try {
     const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/civic_issues';
    await mongoose.connect('mongodb://localhost:27017/civic_issues', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

module.exports = connectDB;