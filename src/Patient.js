import React from 'react';
import './Patient.css';

function Patient() {
  return (
    <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h1 style={{ color: '#1E293B', fontSize: '32px', marginBottom: '1rem' }}>Patient Portal</h1>
      <p style={{ color: '#64748B', fontSize: '18px', marginBottom: '2rem' }}>Welcome to the HealthSafe Cloud Patient Portal Access.</p>
      <a href="/login" style={{ color: '#2563EB', textDecoration: 'none', fontWeight: '600' }}>Back to Login Selection</a>
    </div>
  );
}

export default Patient;