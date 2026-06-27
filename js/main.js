document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-links"); // Target your actual wrapper class

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      // Read string state safely and flip the boolean
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);

      // Toggle visibility state on the navigation link wrapper
      navMenu.classList.toggle("active");
    });
  }
});
