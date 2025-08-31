// Simple navigation and smooth scrolling
document.addEventListener("DOMContentLoaded", function () {
  // Initialize dark mode
  initializeDarkMode();

  // Initialize back to top button
  initializeBackToTop();

  // Initialize tab navigation
  initializeTabNavigation();

  // Initialize profile image rotation
  initializeImageRotation();

  console.log("Portfolio website loaded successfully!");
});

// Profile Image Rotation
function initializeImageRotation() {
  const images = document.querySelectorAll(".image-placeholder img");
  if (images.length < 2) return;

  let currentIndex = 0;

  setInterval(() => {
    // Remove active class from current image
    images[currentIndex].classList.remove("active");

    // Move to next image
    currentIndex = (currentIndex + 1) % images.length;

    // Add active class to next image
    images[currentIndex].classList.add("active");
  }, 5000); // Rotate every 5 seconds
}

// Job Description Toggle
function toggleJobDescription(jobElement) {
  const isExpanded = jobElement.classList.contains("expanded");

  // Close all other job descriptions
  const allJobs = document.querySelectorAll(".job");
  allJobs.forEach((job) => {
    if (job !== jobElement) {
      job.classList.remove("expanded");
    }
  });

  // Toggle current job description
  if (isExpanded) {
    jobElement.classList.remove("expanded");
  } else {
    jobElement.classList.add("expanded");
  }
}

// Tab Navigation
function initializeTabNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const tabContents = document.querySelectorAll(".tab-content");

  // Set initial active states
  setActiveTab("home");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Handle tab navigation (skip resume link)
      if (href.startsWith("#")) {
        e.preventDefault();
        const tabName = href.substring(1); // Remove the #
        setActiveTab(tabName);
      }
      // Resume link will handle normally (external PDF)
    });
  });

  function setActiveTab(activeTabName) {
    // Update nav links
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + activeTabName) {
        link.classList.add("active");
      }
    });

    // Update tab content
    tabContents.forEach((content) => {
      content.classList.remove("active");
    });

    const activeContent = document.getElementById(activeTabName + "-content");
    if (activeContent) {
      activeContent.classList.add("active");
    }

    // Scroll to top when switching tabs
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Dark Mode Toggle
function initializeDarkMode() {
  const darkModeToggle = document.getElementById("darkModeToggle");
  const body = document.body;

  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem("theme") || "light";
  if (currentTheme === "dark") {
    body.classList.add("dark-mode");
    darkModeToggle.textContent = "☀️";
  }

  darkModeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    // Update button icon
    if (body.classList.contains("dark-mode")) {
      darkModeToggle.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      darkModeToggle.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });
}

// Back to Top Button
function initializeBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");

  // Show/hide back to top button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  // Smooth scroll to top when clicked
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
