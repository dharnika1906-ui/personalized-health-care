// Dummy data for demonstration
const consultations = [
  {
    patient: "John Doe",
    today: "2025-10-08",
    nextAppointment: "2025-10-15",
    notes: "Patient is recovering well. Monitor blood pressure daily.",
    prescription: "paracetamol.pdf"
  },
  {
    patient: "Jane Smith",
    today: "2025-10-08",
    nextAppointment: "2025-10-20",
    notes: "Advised routine checkup. Prescribed vitamin D supplements.",
    prescription: "vitaminD.pdf"
  },
  {
    patient: "Robert Brown",
    today: "2025-10-08",
    nextAppointment: "2025-10-18",
    notes: "Follow-up for blood sugar monitoring.",
    prescription: "insulin.pdf"
  }
];

// Render table rows dynamically
function renderConsultations() {
  const tbody = document.querySelector('#consultationTable tbody');
  tbody.innerHTML = '';

  consultations.forEach(item => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td data-label="Patient Name">${item.patient}</td>
      <td data-label="Today's Date">${item.today}</td>
      <td data-label="Next Appointment">${item.nextAppointment}</td>
      <td data-label="Consultation Notes">${item.notes}</td>
      <td data-label="Prescription"><a href="${item.prescription}" target="_blank">View</a></td>
    `;

    tbody.appendChild(row);
  });
}

// Initial render
renderConsultations();
