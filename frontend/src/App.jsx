import React from 'react';
import Dashboard from './components/Dashboard.jsx';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Real-Time Analytics Dashboard</h1>
        <p>Live metrics and events powered by WebSockets</p>
      </header>
      <main className="app-main">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;

