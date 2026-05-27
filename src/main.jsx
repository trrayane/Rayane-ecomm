import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { applyTheme } from './theme.js';
import './styles.css';

// Apply default theme synchronously so the first paint is correct
applyTheme({ mode: 'dark', accent: 'blue' });

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
