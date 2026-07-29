import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Landing from './Landing';
import Login from './Login';
import Admin from './Admin';
import Hospital from './Hospital';
import Patient from './Patient';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/admin" element={<Admin />} />
        <Route path="/login/hospital" element={<Hospital />} />
        <Route path="/login/patient" element={<Patient />} />
      </Routes>
    </Router>
  );
}

export default App;
