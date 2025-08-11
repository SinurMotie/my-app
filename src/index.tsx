import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {BrowserRouter as B} from 'react-router-dom';
import reportWebVitals from './reportWebVitals';
import { Storage } from './Redux-store/ReduxStore';
import { Provider } from 'react-redux';
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <Provider store={Storage}>
      <B>
        <App />
      </B>
    </Provider>
  </React.StrictMode>
);
reportWebVitals();
