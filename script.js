const menu = document.getElementById("mobile");
const navbar = document.getElementById("#navbar");
// const mobileMenu = document.getElementById("mobile-menu");

// menu.addEventListener("click", () => {
//   mobileMenu.classList.toggle("active");
// });

// if (window.innerWidth <= 768) {
//   menu.addEventListener("click", () => {
//     mobileMenu.classList.toggle("active");
//   });
// }

// function toggleMenu() {
//   if (menu.style.display === "none") {
//     menu.style.display = "block";
//     navbar.style.right = "-300px";
//   } else {
//     menu.style.display = "none";
//     navbar.style.right = "0";
//   }
// }

// function closeMenu() {
//   menu.style.display = "none";
//   navbar.style.right = "0";
// }
function toggleMenu() {
  if (navbar.style.right === "-300px") {
    navbar.style.right = "0";
  } else {
    navbar.style.right = "-300px";
  }
}

// function closeMenu() {
//   menu.style.display = "none";
//   navbar.style.right = "0";
// }
