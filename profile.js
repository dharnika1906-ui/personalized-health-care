const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const inputs = document.querySelectorAll("#profileForm input, #profileForm select, #profileForm textarea");

// Enable editing
editBtn.addEventListener("click", () => {
  inputs.forEach(input => {
    input.removeAttribute("readonly");
    input.removeAttribute("disabled");
    input.classList.remove("readonly");
  });
  editBtn.style.display = "none";
  saveBtn.style.display = "inline-block";
  cancelBtn.style.display = "inline-block";
});

// Cancel editing (reload values)
cancelBtn.addEventListener("click", () => {
  window.location.reload();
});

// Save changes (no backend — just local simulation)
saveBtn.addEventListener("click", () => {
  alert("✅ Changes saved successfully! (Frontend only — no backend connected)");
  inputs.forEach(input => {
    input.setAttribute("readonly", true);
    input.setAttribute("disabled", true);
    input.classList.add("readonly");
  });
  saveBtn.style.display = "none";
  cancelBtn.style.display = "none";
  editBtn.style.display = "inline-block";
});