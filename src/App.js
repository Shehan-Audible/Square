import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  const [apiKey, setApiKey] = useState(localStorage.getItem('squareApiKey') || '');

  const handleLogin = (key) => {
    localStorage.setItem('squareApiKey', key);
    setApiKey(key);
  };

  const handleLogout = () => {
    localStorage.removeItem('squareApiKey');
    setApiKey('');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {!apiKey ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard apiKey={apiKey} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;