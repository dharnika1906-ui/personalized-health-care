// Dummy data for demonstration
const medicines = [
  {
    name: "Paracetamol",
    expiry: "2025-12-31",
    category: "Tablet",
    quantity: 50,
    photo: "https://via.placeholder.com/50"
  },
  {
    name: "Cough Syrup",
    expiry: "2025-11-15",
    category: "Syrup",
    quantity: 30,
    photo: "https://via.placeholder.com/50"
  },
  {
    name: "Vitamin Injection",
    expiry: "2025-10-20",
    category: "Injection",
    quantity: 20,
    photo: "https://via.placeholder.com/50"
  }
];

// Function to render table
function renderStock() {
  const tbody = document.querySelector('#stockTable tbody');
  tbody.innerHTML = '';

  medicines.forEach(med => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${med.name}</td>
      <td>${med.expiry}</td>
      <td>${med.category}</td>
      <td>${med.quantity}</td>
      <td><img src="${med.photo}" class="medicine-photo" alt="${med.name}"></td>
    `;

    tbody.appendChild(row);
  });
}

// Initial render
renderStock();
