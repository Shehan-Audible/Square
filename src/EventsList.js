import React, { useState } from 'react';
import { sanitizeError } from './utils/security';
import { STRINGS } from './constants/strings';

function EventsList({ events, apiKey, csrfToken }) {
  const [downloadingUsers, setDownloadingUsers] = useState({});

  const downloadUsers = async (eventId) => {
    setDownloadingUsers(prev => ({ ...prev, [eventId]: true }));
    
    try {
      const response = await fetch(`https://connect.squareup.com/v2/events/${eventId}/users`, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Square-Version': '2025-07-16',
          'X-CSRF-Token': csrfToken
        }
      });

      if (response.ok) {
        const data = await response.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `event-${eventId}-users.json`;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error('Download failed:', sanitizeError(err));
    } finally {
      setDownloadingUsers(prev => ({ ...prev, [eventId]: false }));
    }
  };

  if (events.length === 0) {
    return <p>{STRINGS.NO_EVENTS}</p>;
  }

  return (
    <div>
      <h2>{STRINGS.EVENTS_COUNT} ({events.length})</h2>
      {events.map((event) => (
        <div
          key={event.event_id}
          style={{
            border: '1px solid #ddd',
            borderRadius: '4px',
            padding: '15px',
            marginBottom: '15px',
            backgroundColor: '#f9f9f9'
          }}
        >
          <h3>{event.event_type}</h3>
          <p><strong>{STRINGS.EVENT_ID}</strong> {event.event_id}</p>
          <p><strong>{STRINGS.CREATED}</strong> {new Date(event.created_at).toLocaleString()}</p>
          {event.merchant_id && <p><strong>{STRINGS.MERCHANT_ID}</strong> {event.merchant_id}</p>}
          {event.location_id && <p><strong>{STRINGS.LOCATION_ID}</strong> {event.location_id}</p>}
          
          {event.data && (
            <details style={{ marginTop: '10px' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>{STRINGS.EVENT_DATA}</summary>
              <pre style={{
                backgroundColor: '#f1f1f1',
                padding: '10px',
                borderRadius: '4px',
                overflow: 'auto',
                fontSize: '12px'
              }}>
                {JSON.stringify(event.data, null, 2)}
              </pre>
            </details>
          )}

          <button
            onClick={() => downloadUsers(event.event_id)}
            disabled={downloadingUsers[event.event_id]}
            style={{
              marginTop: '10px',
              padding: '8px 16px',
              backgroundColor: downloadingUsers[event.event_id] ? '#ccc' : '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: downloadingUsers[event.event_id] ? 'not-allowed' : 'pointer'
            }}
          >
            {downloadingUsers[event.event_id] ? STRINGS.DOWNLOADING : STRINGS.DOWNLOAD_USERS}
          </button>
        </div>
      ))}
    </div>
  );
}

export default EventsList;