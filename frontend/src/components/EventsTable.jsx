import React from 'react';

function EventsTable({ events }) {
  if (!events.length) {
    return <div className="events-table-empty">No recent events.</div>;
  }

  return (
    <table className="events-table">
      <thead>
        <tr>
          <th>Time</th>
          <th>Severity</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {events.map((evt) => (
          <tr key={evt.id || evt.timestamp}>
            <td>{new Date(evt.timestamp).toLocaleTimeString()}</td>
            <td>{evt.severity}</td>
            <td>{evt.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EventsTable;

