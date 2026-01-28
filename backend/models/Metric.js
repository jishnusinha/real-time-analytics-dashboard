const mongoose = require('mongoose');

const MetricSchema = new mongoose.Schema(
  {
    metricType: {
      type: String,
      required: true,
      index: true
    },
    value: {
      type: Number,
      required: true
    },
    metadata: {
      type: Object,
      default: {}
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true
    }
  },
  {
    versionKey: false
  }
);

MetricSchema.statics.getRecentMetrics = function (minutes = 15) {
  const since = new Date(Date.now() - minutes * 60 * 1000);
  return this.find({ timestamp: { $gte: since } }).sort({ timestamp: 1 }).lean().exec();
};

const Metric = mongoose.model('Metric', MetricSchema);

module.exports = Metric;

