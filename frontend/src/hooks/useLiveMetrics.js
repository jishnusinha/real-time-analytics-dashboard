import { useEffect, useMemo, useState } from 'react';
import { fetchRecentMetrics, fetchSummary } from '../services/api';
import { subscribeToMessages, subscribeToConnectionStatus } from '../services/socket';

const WINDOW_SIZE = 60; // keep last 60 points per metric type

function groupByMetricType(metrics) {
  const byType = {};
  for (const m of metrics) {
    if (!byType[m.metricType]) {
      byType[m.metricType] = [];
    }
    byType[m.metricType].push(m);
  }
  return byType;
}

export function useLiveMetrics() {
  const [metricsByType, setMetricsByType] = useState({});
  const [summary, setSummary] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const [{ metrics }, summaryRes] = await Promise.all([
          fetchRecentMetrics(),
          fetchSummary()
        ]);
        if (cancelled) return;
        setMetricsByType(groupByMetricType(metrics));
        setSummary(summaryRes.summary || []);
      } catch (err) {
        console.error('Failed to bootstrap metrics', err);
      }
    }

    bootstrap();

    const unsubMessages = subscribeToMessages((message) => {
      if (!message || !message.type) return;

      if (message.type === 'bootstrap') {
        const { metrics } = message.payload || {};
        if (metrics && Array.isArray(metrics)) {
          setMetricsByType(groupByMetricType(metrics));
        }
        return;
      }

      if (message.type === 'metric') {
        const { metricType, value, timestamp, id } = message.payload || {};
        const metric = {
          id,
          metricType,
          value,
          timestamp: timestamp ? new Date(timestamp) : new Date()
        };

        setMetricsByType((prev) => {
          const next = { ...prev };
          const arr = next[metricType] ? [...next[metricType]] : [];
          arr.push(metric);
          if (arr.length > WINDOW_SIZE) {
            arr.splice(0, arr.length - WINDOW_SIZE);
          }
          next[metricType] = arr;
          return next;
        });
      }

      if (message.type === 'event') {
        const evt = {
          id: message.payload?.id,
          severity: message.payload?.severity || 'info',
          message: message.payload?.message || '',
          timestamp: message.payload?.timestamp || new Date().toISOString()
        };
        setEvents((prev) => {
          const next = [evt, ...prev];
          return next.slice(0, 50);
        });
      }
    });

    const unsubStatus = subscribeToConnectionStatus((status) => {
      setConnectionStatus(status);
    });

    return () => {
      cancelled = true;
      unsubMessages();
      unsubStatus();
    };
  }, []);

  const chartSeries = useMemo(() => {
    const result = {};
    for (const [metricType, arr] of Object.entries(metricsByType)) {
      result[metricType] = arr.map((m) => ({
        time: new Date(m.timestamp),
        value: m.value
      }));
    }
    return result;
  }, [metricsByType]);

  return {
    chartSeries,
    summary,
    connectionStatus,
    events
  };
}

