const navbar = document.getElementById("navbar");
const menu = document.getElementById("menu");

// OPEN AND CLOSE MOBILE MENU

function toggleMenu() {
  navbar.classList.toggle("active");

  const isOpen = navbar.classList.contains("active");

  menu.classList.toggle("fa-bars", !isOpen);

  menu.classList.toggle("fa-xmark", isOpen);
}

// CLOSE MENU WHEN CLICKING A NAVIGATION LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

// CLOSE MENU FUNCTION

function closeMenu() {
  navbar.classList.remove("active");

  menu.classList.remove("fa-xmark");

  menu.classList.add("fa-bars");
}

// CLOSE MENU WHEN PRESSING ESCAPE

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// MENU BUTTON EVENT

menu.addEventListener("click", toggleMenu);
// CLOSE MENU WHEN CLICKING OUTSIDE THE MENU

document.addEventListener("click", (event) => {
  const clickedInsideMenu = navbar.contains(event.target);
  const clickedMenuButton = menu.contains(event.target);

  if (!clickedInsideMenu && !clickedMenuButton) {
    closeMenu();
  }
});
