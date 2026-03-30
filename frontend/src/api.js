const API_BASE = 'http://localhost:3001';

export default {
  postEvent: (payload) => fetch(`${API_BASE}/analytics`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-session-id': payload.session_id || '' },
    body: JSON.stringify(payload)
  }),
  getMostClicked: () => fetch(`${API_BASE}/analytics/most-clicked-buttons`).then(r => r.json()),
  getEventsOverTime: (days = 7) => fetch(`${API_BASE}/analytics/events-over-time?days=${days}`).then(r => r.json()),
  getAvgSessionTime: () => fetch(`${API_BASE}/analytics/avg-session-time`).then(r => r.json()),
  getTotalUsersToday: () => fetch(`${API_BASE}/analytics/total-users-today`).then(r => r.json()),
  getStatsCompat: () => fetch(`${API_BASE}/stats`).then(r => r.json())
};
