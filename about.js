/* ===== ABOUT SECTION SCROLL ANIMATION ===== */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".reveal-section");

    if (!section) return;

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show-section");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    observer.observe(section);

});