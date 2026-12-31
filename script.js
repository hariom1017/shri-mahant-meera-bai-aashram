/* =================================
   BOOKING FORM (BOOKING PAGE ONLY)
================================= */
if (document.getElementById("bookingForm")) {
    const WHATSAPP_NUMBER = "918120901653";
    const SUPABASE_URL = "https://hetxmglvzahyonumrfjd.supabase.co"; // Replace with your Supabase URL
    const SUPABASE_KEY = "sb_publishable_pSFR9tE4v-guRs04WYqHyA__UBnRiIS"; // Replace with your Supabase Key

    if (!window.supabase) {
        console.error("Supabase library did not load. Check the CDN script in booking.html.");
    } else {
        const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        const bookingForm = document.getElementById("bookingForm");
        const checkIn = document.getElementById("checkIn");
        const checkOut = document.getElementById("checkOut");

        if (checkIn && checkOut) {
            const today = new Date().toISOString().split("T")[0];
            checkIn.min = today;
            checkOut.min = today;
            checkIn.addEventListener("change", function () {
                checkOut.min = checkIn.value;
                if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = "";
            });

            bookingForm.addEventListener("submit", async function (event) {
                event.preventDefault();
                if (checkOut.value <= checkIn.value) {
                    alert("Check-out date must be after check-in date.");
                    return;
                }
                const bookingDetails = {
                    name: document.getElementById("guestName").value.trim(),
                    mobile: document.getElementById("guestMobile").value.trim(),
                    checkIn: checkIn.value,
                    checkOut: checkOut.value,
                    room: document.getElementById("roomType").value,
                    guests: Number(document.getElementById("guestCount").value),
                    request: document.getElementById("specialRequest").value.trim()
                };
                const { error } = await supabaseClient.from("bookings").insert([{
                    guest_name: bookingDetails.name,
                    guest_mobile: bookingDetails.mobile,
                    check_in: bookingDetails.checkIn,
                    check_out: bookingDetails.checkOut,
                    room_type: bookingDetails.room,
                    guest_count: bookingDetails.guests,
                    special_request: bookingDetails.request || null
                }]);
                if (error) {
                    console.error("Booking Error:", error);
                    alert("Error: " + error.message);
                    return;
                }
                alert("Booking successfully submitted!");
                bookingForm.reset();
            });
        }
    }
}

/* =================================
   CINEMATIC GALLERY JAVASCRIPT
================================= */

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

    if (!lightbox || galleryImages.length === 0) return;

    let currentIndex = 0;

    function showImage(index) {

        currentIndex = (index + galleryImages.length) % galleryImages.length;

        const selectedImage = galleryImages[currentIndex];

        lightboxImage.src = selectedImage.src;
        lightboxImage.alt = selectedImage.alt;

        const title = selectedImage
            .closest(".gallery-card")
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

        lightbox.classList.add("closing");
        lightbox.classList.remove("active");

        setTimeout(function () {

            lightbox.classList.remove("closing");
            document.body.style.overflow = "";

        }, 450);

    }

    galleryImages.forEach(function (image, index) {

        image.closest(".gallery-card").addEventListener("click", function () {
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

        if (event.key === "Escape") {
            closeGallery();
        }

        if (event.key === "ArrowRight") {
            showImage(currentIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showImage(currentIndex - 1);
        }

    });

});
/* ===== ABOUT SECTION SCROLL ANIMATION ===== */

document.addEventListener("DOMContentLoaded", function () {

    const revealSections = document.querySelectorAll(".reveal-section");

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

    revealSections.forEach(function (section) {
        observer.observe(section);
    });

});
/* =================================
   PREMIUM SCROLL REVEAL
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
        ".about-section, .features-section, .floor-intro, .floor-rooms-section, .floor-card, .room-notice-section, .booking-cta, .main-footer, .section-heading"
    );

    // Browser support check
    if (!("IntersectionObserver" in window)) {
        return;
    }

    // Enable animation only when JS is working
    document.documentElement.classList.add("js-reveal-enabled");

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal-section");
        observer.observe(element);
    });

});
/* =====================================
   GOLDEN FLOATING PARTICLE SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

   
    if (document.querySelector(".particle-layer")) {
        return;
    }

    const particleLayer = document.createElement("div");
    particleLayer.className = "particle-layer";

    const particleCount = window.innerWidth < 768 ? 18 : 35;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.className = "gold-particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (12 + Math.random() * 15) + "s";
        particle.style.animationDelay = (-Math.random() * 25) + "s";

        const size = 2 + Math.random() * 3;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particleLayer.appendChild(particle);
    }

    document.body.appendChild(particleLayer);
    console.log("Golden particles loaded:", particleLayer.children.length);

});