const express = require('express');
const Metric = require('../models/Metric');

const router = express.Router();

router.get('/recent', async (req, res) => {
  try {
    const minutes = Number(req.query.minutes) || 15;
    const metrics = await Metric.getRecentMetrics(minutes);
    res.json({ metrics });
  } catch (err) {
    // In a real system we would use structured logging
    console.error('Error fetching recent metrics', err);
    res.status(500).json({ error: 'Failed to load recent metrics' });
  }
});

router.get('/summary', async (_req, res) => {
  try {
    const metrics = await Metric.getRecentMetrics(15);
    const summaryByType = {};

    for (const m of metrics) {
      const key = m.metricType;
      if (!summaryByType[key]) {
        summaryByType[key] = {
          metricType: key,
          count: 0,
          min: m.value,
          max: m.value,
          sum: 0,
          latest: m.value
        };
      }
      const s = summaryByType[key];
      s.count += 1;
      s.sum += m.value;
      s.min = Math.min(s.min, m.value);
      s.max = Math.max(s.max, m.value);
      s.latest = m.value;
    }

    const summary = Object.values(summaryByType).map((s) => ({
      metricType: s.metricType,
      latest: s.latest,
      min: s.min,
      max: s.max,
      avg: s.count ? s.sum / s.count : 0
    }));

    res.json({ summary });
  } catch (err) {
    console.error('Error building summary', err);
    res.status(500).json({ error: 'Failed to load metric summary' });
  }
});

module.exports = router;

