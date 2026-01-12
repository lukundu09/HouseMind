// Hamburger toggle with improved functionality
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  mobileMenu.classList.toggle("show");

  // Update hamburger icon
  hamburger.innerHTML = mobileMenu.classList.contains("show") ? "✕" : "☰";
});
//Buy event listener
document.getElementById("home-page").addEventListener("click", function () {
  window.location.href = "index.html";
});
document.getElementById("market-comparison").addEventListener("click", function () {
  window.location.href = "dashboard.html";
});

document.getElementById("invest").addEventListener("click", function () {
  window.location.href = "invest.html";
});
id="invest"
document.getElementById("view1").addEventListener("click", function () {
  window.location.href = "duneHaven.html";
});

document.getElementById("get-valuation").addEventListener("click", function () {
  window.location.href = "predictform.html";
});
document.getElementById("view2").addEventListener("click", function () {
  window.location.href = "oakridge.html";
});

document.getElementById("view3").addEventListener("click", function () {
  window.location.href = "cedarGrove.html";
});
// Navigation button event listeners
document.getElementById("loginBtn").addEventListener("click", function () {
  window.location.href = "login.html";
});

document.getElementById("signupBtn").addEventListener("click", function () {
  window.location.href = "signup.html";
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
    mobileMenu.classList.remove("show");
    hamburger.innerHTML = "☰";
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
    hamburger.innerHTML = "☰";
  });
});

// Handle window resize
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    mobileMenu.classList.remove("show");
    hamburger.innerHTML = "☰";
  }
});

// FAQ Accordion
const faqs = document.querySelectorAll(".faq-item");

faqs.forEach((item) => {
  item.querySelector(".faq-question").addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
