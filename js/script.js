document.addEventListener("DOMContentLoaded", () => {
  // --- Salary Slider Logic ---
  const salarySlider = document.getElementById("salarySlider");
  const salaryValueDisplay = document.getElementById("salaryValueDisplay");

  if (salarySlider && salaryValueDisplay) {
    salarySlider.addEventListener("input", (e) => {
      salaryValueDisplay.innerText = `$${e.target.value}k/year`;
    });
  }

  // --- Job Card Collapsible Logic ---
  // (Removed JS toggle logic as it's now handled by CSS :checked pseudo-class on .collapsible-input)

  // --- Dropdown Logic (Search, Location, Salary, etc.) ---
  // const dropdownWrappers = document.querySelectorAll(".search-wrapper");
  //
  // dropdownWrappers.forEach((wrapper) => {
  //   const input = wrapper.querySelector(".nav-search");
  //
  //   if (input) {
  //     // Toggle dropdown on input click
  //     input.addEventListener("click", (e) => {
  //       e.stopPropagation(); // Prevent closing immediately
  //
  //       // Close other open dropdowns first (Accordion behavior)
  //       dropdownWrappers.forEach((otherWrapper) => {
  //         if (otherWrapper !== wrapper) {
  //           otherWrapper.classList.remove("active");
  //         }
  //       });
  //
  //       wrapper.classList.toggle("active");
  //     });
  //   }
  // });

  // --- Global Click Listener (Close on Click Outside) ---
  document.addEventListener("click", (e) => {
    // Close Search Dropdowns
    dropdownWrappers.forEach((wrapper) => {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove("active");
      }
    });
    // Removed Logo Dropdown JS because it now uses CSS :focus-within
  });
});
