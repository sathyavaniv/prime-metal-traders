import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import 'swiper/css';
import 'swiper/css/pagination';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/prime-metal-traders">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
