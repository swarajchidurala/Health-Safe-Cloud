import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Landing from './Landing';
import Login from './Login';
import Register from './Register';
import Admin from './Admin';
import Hospital from './Hospital';
import Patient from './Patient';
import DoctorDirectory from './DoctorDirectory';
import PatientRecords from './PatientRecords';
import Appointments from './Appointments';
import WardManagement from './WardManagement';
import LabReports from './LabReports';
import BillingInvoices from './BillingInvoices';
import Settings from './Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='/hospital' element={<Hospital />} />
        <Route path='/patient' element={<Patient />} />
        <Route path='/patient-records' element={<PatientRecords />} />
        <Route path='/appointments' element={<Appointments />} />
        <Route path='/ward-management' element={<WardManagement />} />
        <Route path='/lab-reports' element={<LabReports />} />
        <Route path='/billing-invoices' element={<BillingInvoices />} />
        <Route path='/settings' element={<Settings />} />
        {/* New Route */}
        <Route path='/doctor-directory' element={<DoctorDirectory />} />
      </Routes>
    </Router>
  );
}

export default App;