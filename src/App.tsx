import React from 'react';
import axios from 'axios'
import './assets/index.css'
import Nav from './components/Nav';
import Content from './components/Content';
function App() {
  axios.defaults.baseURL= 'http://localhost:8000/';
  return (
    <div>
      <Nav/>
      <Content/>
    </div>
  );
}

export default App;
