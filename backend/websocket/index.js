const WebSocket = require('ws');
const Metric = require('../models/Metric');
const { WS_PATH } = require('../config');

function initWebSocket(server) {
  const wss = new WebSocket.Server({ server, path: WS_PATH });

  console.log(`WebSocket server listening on path ${WS_PATH}`);

  wss.on('connection', async (ws) => {
    console.log('WebSocket client connected');

    // Send initial bootstrap (recent metrics) so the client can render immediately
    try {
      const recent = await Metric.getRecentMetrics(15);
      ws.send(
        JSON.stringify({
          type: 'bootstrap',
          payload: {
            metrics: recent
          }
        })
      );
    } catch (err) {
      console.error('Failed to send bootstrap metrics', err);
    }

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });

    ws.on('error', (err) => {
      console.error('WebSocket error', err);
    });
  });

  function broadcast(message) {
    const payload = typeof message === 'string' ? message : JSON.stringify(message);

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    });
  }

  return { wss, broadcast };
}

module.exports = {
  initWebSocket
};

