
document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (!navbar || !navLinks) return;

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.setAttribute("aria-label", "Toggle navigation menu");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = "☰";

    navbar.appendChild(menuButton);

    menuButton.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuButton.innerHTML = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");

        });

    });

});
