import React, { useState } from 'react';
import { validateApiKey } from './utils/security';
import { STRINGS } from './constants/strings';

function Login({ onLogin }) {
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const trimmedKey = apiKey.trim();
    if (!validateApiKey(trimmedKey)) {
      setError(STRINGS.INVALID_API_KEY);
      return;
    }
    
    onLogin(trimmedKey);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto' }}>
      <h2>{STRINGS.LOGIN_TITLE}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            {STRINGS.API_KEY_LABEL}
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={STRINGS.API_KEY_PLACEHOLDER}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
            required
          />
        </div>
        {error && (
          <div style={{
            padding: '10px',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            border: '1px solid #f5c6cb',
            borderRadius: '4px',
            marginBottom: '15px'
          }}>
            {error}
          </div>
        )}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {STRINGS.LOGIN_BUTTON}
        </button>
      </form>
    </div>
  );
}

export default Login;