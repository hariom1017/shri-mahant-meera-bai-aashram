document.addEventListener("DOMContentLoaded", function () {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const particleLayer = document.createElement("div");
    particleLayer.className = "particle-layer";

    const particleCount = window.innerWidth < 768 ? 18 : 45;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");
        particle.className = "gold-particle";

        const size = 2 + Math.random() * 3;

        particle.style.left = Math.random() * 100 + "%";
        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.animationDuration = (10 + Math.random() * 15) + "s";
        particle.style.animationDelay = (-Math.random() * 20) + "s";

        particleLayer.appendChild(particle);
    }

    document.body.appendChild(particleLayer);

    console.log("Golden particles loaded:", particleCount);

});