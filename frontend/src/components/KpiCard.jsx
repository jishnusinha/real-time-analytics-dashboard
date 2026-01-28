import React from 'react';

function KpiCard({ label, value, trend }) {
  const trendClass =
    trend && trend.delta != null
      ? trend.delta >= 0
        ? 'kpi-trend up'
        : 'kpi-trend down'
      : 'kpi-trend';

  return (
    <div className="kpi-card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value-row">
        <div className="kpi-value">{value}</div>
        {trend && (
          <div className={trendClass}>
            {trend.delta != null ? (trend.delta >= 0 ? '▲' : '▼') : null}{' '}
            {trend.delta != null ? Math.abs(trend.delta).toFixed(1) : '--'}
            <span style={{ color: '#6b7280', marginLeft: 4 }}>/ {trend.window}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default KpiCard;

