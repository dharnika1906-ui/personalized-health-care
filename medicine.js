// Get the form element
const medicineForm = document.getElementById('medicineForm');

medicineForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  // Get values
  const name = document.getElementById('medicineName').value;
  const expiry = document.getElementById('expiryDate').value;
  const category = document.getElementById('category').value;
  const quantity = document.getElementById('quantity').value;
  const photo = document.getElementById('medicinePhoto').files[0];

  // Simple validation (already required in HTML)
  if(!name || !expiry || !category || !quantity || !photo){
    alert('Please fill all fields!');
    return;
  }

  // For demo: show success message
  alert(Medicine "${name}" added successfully!);

  // Reset the form
  medicineForm.reset();
});