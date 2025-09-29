import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import "./Components/display.css"
import "./Components/buttons.css"

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);