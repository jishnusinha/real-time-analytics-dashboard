require('dotenv').config();

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/realtime-analytics';
const WS_PATH = process.env.WS_PATH || '/ws';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

module.exports = {
  PORT,
  MONGO_URI,
  WS_PATH,
  CORS_ORIGIN
};

