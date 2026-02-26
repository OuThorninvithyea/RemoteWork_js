document.addEventListener("DOMContentLoaded", () => {
  // --- Salary Slider Logic ---
  const salarySlider = document.getElementById("salarySlider");
  const salaryValueDisplay = document.getElementById("salaryValueDisplay");

  if (salarySlider && salaryValueDisplay) {
    salarySlider.addEventListener("input", (e) => {
      salaryValueDisplay.innerText = `$${e.target.value}k/year`;
    });
  }

  // --- Global Click Listener (Close on Click Outside) ---
  const dropdownWrappers = document.querySelectorAll('.search-wrapper');
  document.addEventListener("click", (e) => {
    // Close Search Dropdowns
    dropdownWrappers.forEach((wrapper) => {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove("active");
      }
    });

  });
});
