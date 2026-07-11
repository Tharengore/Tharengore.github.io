"use strict";

const menuButton = document.querySelector(".menu-button");
const navigationLinks = document.querySelector(".nav-links");
const navigationItems = document.querySelectorAll(".nav-links a");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (menuButton && navigationLinks) {
    menuButton.addEventListener("click", () => {
        const menuIsOpen = navigationLinks.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            menuIsOpen.toString()
        );
    });
}

navigationItems.forEach((navigationItem) => {
    navigationItem.addEventListener("click", () => {
        navigationLinks?.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
    });
});