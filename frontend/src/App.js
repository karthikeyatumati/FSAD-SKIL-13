import React from 'react';
import HealthStatus   from './components/HealthStatus';
import ProductManager from './components/ProductManager';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="app-header">
        <h1>🚀 {process.env.REACT_APP_APP_NAME || 'FSAD Skill-13'}</h1>
        <p>Department of CSE, CS&IT, AI&DS — SKILL-13</p>
        <p className="subtitle">Deployment of Full-Stack Application (React + Spring Boot)</p>
        <p className="env-tag">
          API: {process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080'} &nbsp;|&nbsp;
          v{process.env.REACT_APP_VERSION || '1.0.0'}
        </p>
      </div>
      <div className="app-body">
        <HealthStatus />
        <ProductManager />
      </div>
    </div>
  );
}

export default App;
