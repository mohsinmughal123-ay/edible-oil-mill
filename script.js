
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Toggle menu on icon click
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation(); // 👈 page click se roke
    navLinks.classList.toggle("active");
  });

  // Close menu when clicking anywhere on page
  document.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });

  // Stop closing when clicking inside menu
  navLinks.addEventListener("click", (e) => {
    e.stopPropagation();
  });
