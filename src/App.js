import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Landing from './Dashboard/Landing';
import Login from './Dashboard/Login';
import Register from './Dashboard/Register';
import Admin from './admin/Admin';
import Hospital from './Hospital/Hospital';
import PatientLayout from './Patient/PatientLayout';
import Dashboard from './Patient/Dashboard';
import HealthProfile from './Patient/HealthProfile';
import MedicalRecords from './Patient/MedicalRecords';
import AccessRequests from './Patient/AccessRequests';
import MedicineReminder from './Patient/MedicineReminder';
import Appointments from './Patient/Appointments';
import Hospitals from './Patient/Hospitals';
import Notifications from './Patient/Notifications';
import Settings from './Patient/Settings';
import { NotificationProvider } from './admin/context/NotificationContext';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/hospital" element={<Hospital />} />
          <Route path="/patient" element={<PatientLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<HealthProfile />} />
            <Route path="records" element={<MedicalRecords />} />
            <Route path="access" element={<AccessRequests />} />
            <Route path="medicine" element={<MedicineReminder />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="hospitals" element={<Hospitals />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
