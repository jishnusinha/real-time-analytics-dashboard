const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchRecentMetrics(minutes = 15) {
  const url = new URL('/api/metrics/recent', API_BASE_URL);
  url.searchParams.set('minutes', String(minutes));
  const res = await fetch(url.toString());
  return handleResponse(res);
}

export async function fetchSummary() {
  const res = await fetch(`${API_BASE_URL}/api/metrics/summary`);
  return handleResponse(res);
}

