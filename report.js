const healthReportForm = document.getElementById('healthReportForm');

healthReportForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  const formData = new FormData(healthReportForm);

  const reportName = formData.get('reportName');
  const category = formData.get('category');
  const doctor = formData.get('doctor');
  const hospital = formData.get('hospital');
  const date = formData.get('date');
  const file = formData.get('file');

  if(!reportName || !category || !doctor || !hospital || !date || !file){
    alert('Please fill all fields!');
    return;
  }

  // Demo: show success message
  alert(`Health report "${reportName}" uploaded successfully!`);

  // Reset the form
  healthReportForm.reset();
});
