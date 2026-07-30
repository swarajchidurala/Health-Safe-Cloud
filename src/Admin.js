import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const navItems = [
  { name: 'Dashboard', icon: 'bi-speedometer2', active: true },
  { name: 'Hospitals', icon: 'bi-hospital' },
  { name: 'Hospital Requests', icon: 'bi-file-earmark-medical' },
  { name: 'Analytics', icon: 'bi-bar-chart-line' },
  { name: 'Patients', icon: 'bi-people' },
  { name: 'Reports', icon: 'bi-journal-richtext' },
  { name: 'Notifications', icon: 'bi-bell' },
  { name: 'Settings', icon: 'bi-gear' },
  { name: 'Logout', icon: 'bi-box-arrow-right' }
];

const stats = [
  { title: 'Total Hospitals', value: '128', growth: '+12.5%' },
  { title: 'Total Doctors', value: '542', growth: '+8.7%' },
  { title: 'Total Patients', value: '12,845', growth: '+15.6%' },
  { title: 'Total Health Records', value: '45,231', growth: '+10.1%' },
  { title: "Today's Logins", value: '1,234', growth: '+18.2%' },
  { title: 'Cloud Storage Used', value: '320 GB / 1 TB', growth: '32%', progress: 32 }
];

function Admin() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const lineChartRef = useRef(null);
  const barChartRef = useRef(null);
  const doughnutChartRef = useRef(null);
  const lineChartInstance = useRef(null);
  const barChartInstance = useRef(null);
  const doughnutChartInstance = useRef(null);

  const handleNavClick = (itemName) => {
    if (itemName === 'Logout') {
      navigate('/login');
    }
  };

  useEffect(() => {
    const Chart = window.Chart;

    if (!Chart || !lineChartRef.current || !barChartRef.current || !doughnutChartRef.current) {
      return undefined;
    }

    lineChartInstance.current?.destroy();
    barChartInstance.current?.destroy();
    doughnutChartInstance.current?.destroy();

    lineChartInstance.current = new Chart(lineChartRef.current, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Hospitals',
            data: [18, 24, 28, 32, 38, 44],
            borderColor: '#0B5ED7',
            backgroundColor: 'rgba(11, 94, 215, 0.16)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(7, 27, 82, 0.08)' } },
          x: { grid: { display: false } }
        }
      }
    });

    barChartInstance.current = new Chart(barChartRef.current, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Patients',
            data: [420, 500, 560, 610, 720, 780],
            backgroundColor: ['#0B5ED7', '#2d7ff8', '#5a9ef8', '#0B5ED7', '#2d7ff8', '#5a9ef8'],
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(7, 27, 82, 0.08)' } },
          x: { grid: { display: false } }
        }
      }
    });

    doughnutChartInstance.current = new Chart(doughnutChartRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Hospitals', 'Doctors', 'Patients', 'Records'],
        datasets: [
          {
            data: [30, 25, 30, 15],
            backgroundColor: ['#0B5ED7', '#3A6FF0', '#72A6F8', '#DDEBFF'],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%'
      }
    });

    return () => {
      lineChartInstance.current?.destroy();
      barChartInstance.current?.destroy();
      doughnutChartInstance.current?.destroy();
    };
  }, []);

  return (
    <div className="admin-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand-box">
            <div className="brand-icon">
              <i className="bi bi-hospital"></i>
            </div>
            <div>
              <h3>HealthSafe Cloud</h3>
              <p>Medical Control Center</p>
            </div>
          </div>
          <button className="sidebar-close" type="button" onClick={() => setSidebarOpen(false)}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <a 
              href="#" 
              className={`nav-link ${item.active ? 'active' : ''}`} 
              key={item.name}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.name);
              }}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="footer-card">
            <p>Secure care operations</p>
            <strong>All systems healthy</strong>
          </div>
        </div>
      </aside>

      <main className="content-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="sidebar-toggle" type="button" onClick={() => setSidebarOpen(true)}>
              <i className="bi bi-list"></i>
            </button>
            <label className="search-box">
              <i className="bi bi-search"></i>
              <input type="text" placeholder="Search anything..." />
            </label>
          </div>

          <div className="topbar-right">
            <button className="icon-button" type="button">
              <i className="bi bi-bell"></i>
              <span className="badge">3</span>
            </button>
            <button className="icon-button" type="button">
              <i className="bi bi-chat-left-dots"></i>
              <span className="badge">5</span>
            </button>
            <button className="icon-button" type="button">
              <i className="bi bi-gear"></i>
            </button>
            <div className="profile-card">
              <div className="avatar">DS</div>
              <div>
                <strong>Dr. Deekshitha</strong>
                <p>Admin</p>
              </div>
              <i className="bi bi-chevron-down"></i>
            </div>
          </div>
        </header>

        <section className="page-header">
          <div>
            <p className="eyebrow">Operations overview</p>
            <h1>Dashboard</h1>
          </div>
          <button className="btn btn-primary rounded-pill" type="button">+ New Report</button>
        </section>

        <section className="stats-grid">
          {stats.map((stat, index) => (
            <article className={`stat-card ${index % 2 === 0 ? 'accent' : ''}`} key={stat.title}>
              <div className="stat-card-top">
                <span>{stat.title}</span>
                <span className={`trend ${stat.growth.startsWith('+') ? 'up' : 'down'}`}>{stat.growth}</span>
              </div>
              <h3>{stat.value}</h3>
              {stat.progress ? (
                <div className="progress-wrapper">
                  <div className="progress-bar">
                    <div style={{ width: `${stat.progress}%` }}></div>
                  </div>
                  <small>{stat.progress}% of target</small>
                </div>
              ) : null}
            </article>
          ))}
        </section>

        <section className="charts-grid">
          <article className="panel panel-large">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Growth rate</p>
                <h2>Hospital Growth</h2>
              </div>
              <span className="pill">+24% this quarter</span>
            </div>
            <div className="chart-box">
              <canvas ref={lineChartRef}></canvas>
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Admissions</p>
                <h2>Patient Registration</h2>
              </div>
            </div>
            <div className="chart-box">
              <canvas ref={barChartRef}></canvas>
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Distribution</p>
                <h2>Analytics</h2>
              </div>
            </div>
            <div className="chart-box chart-box-donut">
              <canvas ref={doughnutChartRef}></canvas>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Admin;

