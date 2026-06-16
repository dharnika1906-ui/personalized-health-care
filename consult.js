// Set today's date automatically
document.getElementById('todayDate').valueAsDate = new Date();

// Array to store consultation entries
let consultations = [];

// Form submission handler
const consultForm = document.getElementById('consultForm');

consultForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const patientName = document.getElementById('patientName').value;
  const todayDate = document.getElementById('todayDate').value;
  const nextAppointment = document.getElementById('nextAppointment').value;
  const notes = document.getElementById('notes').value;

  // File handling
  const fileInput = document.getElementById('prescriptionPhoto');
  let fileName = "";
  if(fileInput.files.length > 0){
    fileName = fileInput.files[0].name;
  }

  // Add entry to consultations array
  consultations.push({
    patientName,
    todayDate,
    nextAppointment,
    notes,
    prescription: fileName
  });

  // Optional: Save to localStorage
  localStorage.setItem('consultations', JSON.stringify(consultations));

  // Reset form
  consultForm.reset();
  document.getElementById('todayDate').valueAsDate = new Date();

  alert('Consultation saved successfully!');
});
