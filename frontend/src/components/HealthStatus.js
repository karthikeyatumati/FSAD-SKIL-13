import React, { useState, useEffect } from 'react';
import { checkHealth } from './api';

function HealthStatus() {
  const [health, setHealth] = useState(null);
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    checkHealth()
      .then(r => { setHealth(r.data); setStatus('up'); })
      .catch(() => setStatus('down'));
  }, []);

  return (
    <div className={`health-bar ${status}`}>
      {status === 'checking' && '⏳ Checking backend connection...'}
      {status === 'up'       && `✅ Backend UP — ${health?.app} | ${health?.timestamp?.slice(0,19)}`}
      {status === 'down'     && '❌ Backend is unreachable. Start Spring Boot on port 8080.'}
    </div>
  );
}

export default HealthStatus;
