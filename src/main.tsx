import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app.tsx'; // Import root component
// import './index.css'; // Import styles

// Find the 'root' element in HTML and render the App component
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);