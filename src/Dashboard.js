import React, { useState, useEffect } from 'react';
import EventsList from './EventsList';
import { generateCSRFToken, sanitizeError } from './utils/security';
import { STRINGS } from './constants/strings';

function Dashboard({ apiKey, onLogout }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [csrfToken] = useState(() => generateCSRFToken());

  const fetchEvents = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('https://connect.squareup.com/v2/events', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Square-Version': '2025-07-16',
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        }
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error(STRINGS.API_ERROR);
        }
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      setEvents(data.events || []);
    } catch (err) {
      setError(sanitizeError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>{STRINGS.DASHBOARD_TITLE}</h1>
        <button
          onClick={onLogout}
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {STRINGS.LOGOUT_BUTTON}
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={fetchEvents}
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#ccc' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? STRINGS.FETCHING_BUTTON : STRINGS.FETCH_EVENTS_BUTTON}
        </button>
      </div>

      {error && (
        <div style={{
          padding: '10px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          border: '1px solid #f5c6cb',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          {STRINGS.ERROR_PREFIX} {error}
        </div>
      )}

      <EventsList events={events} apiKey={apiKey} csrfToken={csrfToken} />
    </div>
  );
}

export default Dashboard;