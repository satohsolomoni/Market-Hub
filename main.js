//Menu Icon

const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav");

menuButton.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});