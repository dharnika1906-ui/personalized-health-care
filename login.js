// Password toggle
function togglePassword() {
  const input = document.getElementById('password');
  input.type = input.type === 'password' ? 'text' : 'password';
}

// Handle form submission
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  const email = loginForm.querySelector('input[type="username"]').value;
  const password = loginForm.querySelector('input[type="password"]').value;
  const errorMessage = document.getElementById('errorMessage');

  // Password validation: at least 8 chars, 1 uppercase, 1 number, 1 special char
  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  if(!email || !password){
    alert('Please fill all fields!');
    return;
  }

  if(!passwordPattern.test(password)) {
    errorMessage.style.display = 'block';
    return;
  } else {
    errorMessage.style.display = 'none';
  }

  // For demo: redirect to admin page
  alert('Login successful!');
  window.location.href = 'admin.html';
});
