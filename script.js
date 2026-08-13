// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// ================= CLOSE MENU AFTER CLICK =================

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

// ================= PORTFOLIO MESSAGE =================

console.log("Elakiya's Portfolio Loaded Successfully!");
