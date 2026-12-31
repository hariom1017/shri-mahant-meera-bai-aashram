
document.addEventListener("DOMContentLoaded", function () {

    const galleryImages = document.querySelectorAll(
        ".view-gallery-grid .gallery-card img"
    );

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCounter = document.getElementById("lightboxCounter");

    const closeButton = document.getElementById("lightboxClose");
    const prevButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    if (!lightbox || !lightboxImage || !closeButton ||
        !prevButton || !nextButton || galleryImages.length === 0) {
        console.error("Gallery elements not found!");
        return;
    }

    let currentIndex = 0;

    function showImage(index) {
        currentIndex = (index + galleryImages.length) % galleryImages.length;

        const selectedImage = galleryImages[currentIndex];

        lightboxImage.src = selectedImage.src;
        lightboxImage.alt = selectedImage.alt;

        const title = selectedImage.closest(".gallery-card")
            .querySelector("h3");

        lightboxTitle.textContent = title
            ? title.textContent
            : "Chitrakoot Gallery";

        lightboxCounter.textContent =
            (currentIndex + 1) + " / " + galleryImages.length;
    }

    function openGallery(index) {
        showImage(index);
        lightbox.classList.remove("closing");
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeGallery() {
        if (!lightbox.classList.contains("active")) return;

        lightbox.classList.remove("active");
        lightbox.classList.add("closing");

        setTimeout(function () {
            lightbox.classList.remove("closing");
            document.body.style.overflow = "";
        }, 450);
    }

    galleryImages.forEach(function (img, index) {
        img.closest(".gallery-card").addEventListener("click", function () {
            openGallery(index);
        });
    });

    closeButton.addEventListener("click", closeGallery);

    nextButton.addEventListener("click", function () {
        showImage(currentIndex + 1);
    });

    prevButton.addEventListener("click", function () {
        showImage(currentIndex - 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeGallery();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") closeGallery();
        if (event.key === "ArrowRight") showImage(currentIndex + 1);
        if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    });

});
