const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-links a");

// function openMenu(){
//   menuBtn.classList.add("active");
//   navMenu.classList.add("active");
//   menuBtn.setAttribute("aria-expanded", "true");
//   document.body.style.overflow = " hidden";
// }
function openMenu(){
  menuBtn.classList.add("active");
  navMenu.classList.add("active");
  navLinks.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  menuBtn.classList.remove("active");
  navMenu.classList.remove("active");
  menuBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function toggleMenu() {
  if (navMenu.classList.contains("active")) {
    closeMenu();
  } else {
    openMenu();
  }
}

menuBtn.addEventListener("click", toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
  
});

document.addEventListener("click", (event) => {
  if (
    navMenu.classList.contains("active") &&
    !navMenu.contains(event.target) &&
    !menuBtn.contains(event.target)
  ) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});
