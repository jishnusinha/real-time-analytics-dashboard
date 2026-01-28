const Metric = require('../models/Metric');

function randomInRange(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

/**
 * Start a simple synthetic data generator.
 * Every second it will emit metrics and invoke the provided broadcast function.
 */
function startDataGenerator(broadcast) {
  console.log('Starting synthetic data generator');

  setInterval(async () => {
    const now = new Date();

    const samples = [
      {
        metricType: 'cpu_usage',
        value: randomInRange(10, 95),
        metadata: { unit: '%' },
        timestamp: now
      },
      {
        metricType: 'requests_per_minute',
        value: randomInRange(100, 2000),
        metadata: { unit: 'rpm' },
        timestamp: now
      },
      {
        metricType: 'error_rate',
        value: randomInRange(0, 10),
        metadata: { unit: '%' },
        timestamp: now
      }
    ];

    try {
      const created = await Metric.insertMany(samples, { ordered: false });

      created.forEach((m) => {
        broadcast({
          type: 'metric',
          payload: {
            id: m._id.toString(),
            metricType: m.metricType,
            value: m.value,
            timestamp: m.timestamp
          }
        });
      });
    } catch (err) {
      console.error('Failed to generate metrics', err);
    }
  }, 1000);
}

module.exports = {
  startDataGenerator
};

