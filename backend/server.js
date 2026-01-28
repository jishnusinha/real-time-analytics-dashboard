const http = require('http');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const { PORT, MONGO_URI, CORS_ORIGIN } = require('./config');
const { initWebSocket } = require('./websocket');
const { startDataGenerator } = require('./services/dataGenerator');
const metricsRouter = require('./routes/metrics');

const app = express();

app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: false
  })
);
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/metrics', metricsRouter);

const server = http.createServer(app);
const { broadcast } = initWebSocket(server);

async function start() {
  try {
    await mongoose.connect(MONGO_URI, {
      autoIndex: true
    });
    console.log('Connected to MongoDB');

    server.listen(PORT, () => {
      console.log(`HTTP server listening on http://localhost:${PORT}`);
    });

    startDataGenerator(broadcast);
  } catch (err) {
    console.error('Failed to start backend', err);
    process.exit(1);
  }
}

start();

