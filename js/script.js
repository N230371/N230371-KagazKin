//* header started
const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("active");

  console.log("Menu state:", isOpen);

  // Update accessibility attributes
  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );

  // Change hamburger to cross and vice versa
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

function closeMenu() {
  navbar.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");

  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}
// theme toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.innerHTML = isDark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
});

//* header ended

//* hero section greeting
const greeting = document.querySelector(".hero-greeting")

function updateGreeting() {
    const currentHour = new Date().getHours()

    let message;

    if (currentHour < 12) {
        message="Good Morning! Begin with a fresh page."
    } else if (currentHour < 17) {
        message="Good Afternoon! Make time your thoughts."
    } else {
        message="Good evening! Unwind with your thoughts."
    }

    greeting.innerText=message
}

updateGreeting();
