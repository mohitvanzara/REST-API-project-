const mongoose = require('mongoose');

async function connectMongoDb(url){
  try {
    await mongoose.connect(url);
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });
    mongoose.connection.once('open', () => {
      console.log('MongoDB connection opened');
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
    throw err;
  }
}

module.exports = { connectMongoDb };