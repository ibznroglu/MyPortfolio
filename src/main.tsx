import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import '@fontsource-variable/raleway/wght.css';
import './index.css';
import App from './App';

// The analytics script exists only on Vercel. Locally, and in the Lighthouse run
// against vite preview, its path would answer with index.html and log an error.
const isLocal = window.location.hostname === 'localhost';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root is missing from index.html');

createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    {!isLocal && <Analytics />}
  </React.StrictMode>,
);
