// Dummy data for demonstration
const medicines = [
  {
    name: "Paracetamol",
    expiry: "2025-10-12",
    quantity: 50,
    photo: "https://via.placeholder.com/50"
  },
  {
    name: "Cough Syrup",
    expiry: "2025-10-10",
    quantity: 30,
    photo: "https://via.placeholder.com/50"
  },
  {
    name: "Vitamin Injection",
    expiry: "2025-11-20",
    quantity: 20,
    photo: "https://via.placeholder.com/50"
  }
];

// Function to calculate days until expiry
function daysUntilExpiry(dateStr) {
  const today = new Date();
  const expiryDate = new Date(dateStr);
  const diffTime = expiryDate - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// Render table rows dynamically
function renderExpiryTable() {
  const tbody = document.querySelector('#expiryTable tbody');
  tbody.innerHTML = '';

  medicines.forEach(med => {
    const row = document.createElement('tr');

    const daysLeft = daysUntilExpiry(med.expiry);
    if(daysLeft <= 7) { // highlight if <= 7 days remaining
      row.classList.add('expiring-soon');
    }

    row.innerHTML = `
      <td data-label="Medicine Name">${med.name}</td>
      <td data-label="Days Until Expiry">${daysLeft}</td>
      <td data-label="Expiry Date">${med.expiry}</td>
      <td data-label="Quantity">${med.quantity}</td>
      <td data-label="Photo"><img src="${med.photo}" alt="${med.name}"></td>
    `;

    tbody.appendChild(row);
  });
}

// Initial render
renderExpiryTable();
