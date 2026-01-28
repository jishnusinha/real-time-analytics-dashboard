import React, { useMemo } from 'react';
import { useLiveMetrics } from '../hooks/useLiveMetrics';
import TimeSeriesChart from './charts/TimeSeriesChart.jsx';
import KpiCard from './KpiCard.jsx';
import EventsTable from './EventsTable.jsx';

function Dashboard() {
  const { chartSeries, summary, connectionStatus, events } = useLiveMetrics();

  const metricsMap = useMemo(() => {
    const map = {};
    summary.forEach((s) => {
      map[s.metricType] = s;
    });
    return map;
  }, [summary]);

  const cpuSummary = metricsMap['cpu_usage'];
  const rpmSummary = metricsMap['requests_per_minute'];
  const errorSummary = metricsMap['error_rate'];

  const connectionClass =
    connectionStatus === 'connected'
      ? 'connection-status connected'
      : connectionStatus === 'reconnecting'
      ? 'connection-status reconnecting'
      : 'connection-status disconnected';

  return (
    <div className="dashboard-grid">
      <div className="dashboard-grid-left">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Key Metrics</div>
            <span className="badge">Last 15 minutes</span>
          </div>
          <div className="kpi-grid">
            <KpiCard
              label="CPU usage"
              value={cpuSummary ? `${cpuSummary.latest.toFixed(1)} %` : '--'}
              trend={
                cpuSummary && {
                  delta: cpuSummary.latest - cpuSummary.avg,
                  window: 'avg'
                }
              }
            />
            <KpiCard
              label="Requests / min"
              value={rpmSummary ? rpmSummary.latest.toFixed(0) : '--'}
              trend={
                rpmSummary && {
                  delta: rpmSummary.latest - rpmSummary.avg,
                  window: 'avg'
                }
              }
            />
            <KpiCard
              label="Error rate"
              value={errorSummary ? `${errorSummary.latest.toFixed(2)} %` : '--'}
              trend={
                errorSummary && {
                  delta: errorSummary.latest - errorSummary.avg,
                  window: 'avg'
                }
              }
            />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Throughput</div>
            <span className="badge">Requests per minute</span>
          </div>
          <TimeSeriesChart data={chartSeries['requests_per_minute'] || []} color="#22c55e" />
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">CPU &amp; Errors</div>
            <span className="badge">CPU usage &amp; error rate</span>
          </div>
          <TimeSeriesChart data={chartSeries['cpu_usage'] || []} color="#38bdf8" />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Live Events</div>
            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 2 }}>
              Synthetic anomalies and operational signals
            </div>
          </div>
          <span className={connectionClass}>{connectionStatus}</span>
        </div>
        <EventsTable events={events} />
      </div>
    </div>
  );
}

export default Dashboard;

