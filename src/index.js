// src/index.js
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// מוצא את ה-div#root
const container = document.getElementById('root');
const root = createRoot(container);

// מרנדר את רכיב App אל ה-root
root.render(
  
    <App />
);