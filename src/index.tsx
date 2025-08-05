import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {BrowserRouter as B} from 'react-router-dom';
import reportWebVitals from './reportWebVitals';
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <B>
      <App />
    </B>
  </React.StrictMode>
);
reportWebVitals();
