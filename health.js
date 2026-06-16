// Example dynamic data
const reports = [
  {
    name: "Blood Test",
    category: "Lab",
    doctor: "Dr. Smith",
    hospital: "City Hospital",
    date: "2025-10-01",
    file: "#"
  },
  {
    name: "X-Ray Chest",
    category: "Scan",
    doctor: "Dr. Johnson",
    hospital: "City Hospital",
    date: "2025-09-15",
    file: "#"
  }
];

// Render table dynamically
const tbody = document.querySelector('table tbody');
tbody.innerHTML = '';

reports.forEach(report => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td data-label="Report Name">${report.name}</td>
    <td data-label="Category">${report.category}</td>
    <td data-label="Doctor">${report.doctor}</td>
    <td data-label="Hospital">${report.hospital}</td>
    <td data-label="Date">${report.date}</td>
    <td data-label="File"><a href="${report.file}" target="_blank">View</a></td>
  `;
  tbody.appendChild(row);
});
