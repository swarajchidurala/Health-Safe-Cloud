const lineCtx = document.getElementById('lineChart');
const barCtx = document.getElementById('barChart');
const doughnutCtx = document.getElementById('doughnutChart');

if (window.Chart) {
  new window.Chart(lineCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Hospitals',
        data: [18, 24, 28, 32, 38, 44],
        borderColor: '#0B5ED7',
        backgroundColor: 'rgba(11, 94, 215, 0.16)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true }, x: { grid: { display: false } } } }
  });

  new window.Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Patients',
        data: [420, 500, 560, 610, 720, 780],
        backgroundColor: ['#0B5ED7', '#2d7ff8', '#5a9ef8', '#0B5ED7', '#2d7ff8', '#5a9ef8'],
        borderRadius: 8
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });

  new window.Chart(doughnutCtx, {
    type: 'doughnut',
    data: {
      labels: ['Hospitals', 'Doctors', 'Patients', 'Records'],
      datasets: [{ data: [30, 25, 30, 15], backgroundColor: ['#0B5ED7', '#3A6FF0', '#72A6F8', '#DDEBFF'], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '70%' }
  });
}
