document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.getElementById("gallery");

    // ---------------------------------------------------------
    // IMPORTANT: Add your image file names here!
    // Make sure you create an 'images' folder in your directory
    // and put your photos in there.
    // Example: "images/photo1.jpg", "images/photo2.png"
    // ---------------------------------------------------------
    const photos = [
        // --- Numbered .jpeg files ---
        "images/Image (1).jpeg",
        "images/Image (2).jpeg",
        "images/Image (3).jpeg",
        "images/Image (4).jpeg",
        "images/Image (5).jpeg",
        "images/Image (6).jpeg",
        "images/Image (7).jpeg",
        "images/Image (8).jpeg",
        "images/Image (9).jpeg",
        "images/Image (10).jpeg",
        "images/Image (11).jpeg",
        "images/Image (12).jpeg",
        "images/Image (13).jpeg",
        "images/Image (14).jpeg",
        "images/Image (15).jpeg",
        "images/Image (16).jpeg",

        // --- Numbered .jpg files ---
        "images/Image (1).jpg",
        "images/Image (2).jpg",
        "images/Image (3).jpg",
        "images/Image (4).jpg",
        "images/Image (5).jpg",
        "images/Image (6).jpg",
        "images/Image (7).jpg",
        "images/Image (8).jpg",
        "images/Image (9).jpg",
        "images/Image (10).jpg",
        "images/Image (11).jpg",
        "images/Image (12).jpg",
        "images/Image (13).jpg",
        "images/Image (14).jpg",
        "images/Image (15).jpg",
        "images/Image (16).jpg",
        "images/Image (17).jpg",
        "images/Image (18).jpg",
        "images/Image (19).jpg",
        "images/Image (20).jpg",
        "images/Image (21).jpg",
        "images/Image (22).jpg",
        "images/Image (23).jpg",
        "images/Image (24).jpg",
        "images/Image (25).jpg",
        "images/Image (26).jpg",
        "images/Image (27).jpg",
        "images/Image (28).jpg",
        "images/Image (29).jpg",
        "images/Image (30).jpg",
        "images/Image (31).jpg",
        "images/Image (32).jpg",
        "images/Image (33).jpg",
        "images/Image (34).jpg",
        "images/Image (35).jpg",
        "images/Image (36).jpg",
        "images/Image (37).jpg",
        "images/Image (38).jpg",
        "images/Image (39).jpg",
        "images/Image (40).jpg",
        "images/Image (41).jpg",
        "images/Image (42).jpg",
        "images/Image (43).jpg",
        "images/Image (44).jpg",
        "images/Image (45).jpg",
        "images/Image (46).jpg",
        "images/Image (47).jpg",
        "images/Image (48).jpg",
        "images/Image (49).jpg",
        "images/Image (50).jpg",
        "images/Image (51).jpg",
        "images/Image (52).jpg",
        "images/Image (53).jpg",
        "images/Image (54).jpg",
        "images/Image (55).jpg",
        "images/Image (56).jpg",
        "images/Image (57).jpg",
        "images/Image (58).jpg",
        "images/Image (59).jpg",
        "images/Image (60).jpg",
        "images/Image (61).jpg",
        "images/Image (62).jpg",
        "images/Image (63).jpg",
        "images/Image (64).jpg",
        "images/Image (65).jpg",
        "images/Image (66).jpg",
        "images/Image (67).jpg",
        "images/Image (68).jpg",
        "images/Image (69).jpg",
        "images/Image (70).jpg",
        "images/Image (71).jpg",
        "images/Image (72).jpg",
        "images/Image (73).jpg",
        "images/Image (74).jpg",
        "images/Image (75).jpg",
        "images/Image (76).jpg",
        "images/Image (77).jpg",
        "images/Image (78).jpg",
        "images/Image (79).jpg",
        "images/Image (80).jpg",
        "images/Image (81).jpg",
        "images/Image (82).jpg",
        "images/Image (83).jpg",
        "images/Image (84).jpg",
        "images/Image (85).jpg",
        "images/Image (86).jpg",
        "images/Image (87).jpg",
        "images/Image (88).jpg",
        "images/Image (89).jpg",
        "images/Image (90).jpg",
        "images/Image (91).jpg",
        "images/Image (92).jpg",
        "images/Image (93).jpg",
        "images/Image (94).jpg",
        "images/Image (95).jpg",
        "images/Image (96).jpg",
        "images/Image (97).jpg",
        "images/Image (98).jpg",
        "images/Image (99).jpg",
        "images/Image (100).jpg",
        "images/Image (101).jpg",
        "images/Image (102).jpg",
        "images/Image (103).jpg",
        "images/Image (104).jpg",
        "images/Image (106).jpg",
        "images/Image (107).jpg",
        "images/Image (108).jpg",

        // --- WhatsApp images ---
        "images/WhatsApp Image 2026-05-10 at 11.51.00 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.01 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.02 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.03 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.04 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.05 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.07 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.08 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.09 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.10 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.12 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.13 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.13 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.13 PM (2).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.14 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.14 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.14 PM (2).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.15 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.15 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.16 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.16 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.16 PM (2).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.17 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.17 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.17 PM (2).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.18 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.18 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.18 PM (2).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.19 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.20 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.22 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.23 PM.jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.23 PM (1).jpeg",
        "images/WhatsApp Image 2026-05-10 at 11.51.25 PM.jpeg",

        // --- Extra image ---
        "images/image01.jpeg",
    ];

    // The available CSS vectors
    const vectors = ["camera-vector", "popcorn-vector"];

    // The available positions for the vectors around the photo
    const vectorPositions = ["left", "right", "top-left", "top-right"];

    // 1. Dynamically Inject Photos into the Gallery
    photos.forEach((photoSrc, index) => {
        // Wrapper for the scroll animation
        const wrapper = document.createElement("div");
        wrapper.className = "photo-wrapper";

        // Alternate fade in from left and right
        if (index % 2 === 0) {
            wrapper.classList.add("fade-in-left");
        } else {
            wrapper.classList.add("fade-in-right");
        }

        // The film frame container
        const filmFrame = document.createElement("div");
        filmFrame.className = "film-frame";

        // The image container
        const imgContainer = document.createElement("div");
        imgContainer.className = "image-container";

        // The actual image
        const img = document.createElement("img");
        img.src = photoSrc;
        img.alt = `Memory ${index + 1}`;

        // If image fails to load, show a placeholder (for demonstration)
        img.onerror = () => {
            img.style.display = "none";
            const placeholder = document.createElement("p");
            placeholder.className = "placeholder-text";
            placeholder.innerText = `Image not found: ${photoSrc}\n(Add image to folder)`;
            imgContainer.appendChild(placeholder);
        };

        imgContainer.appendChild(img);
        filmFrame.appendChild(imgContainer);
        wrapper.appendChild(filmFrame);

        // Randomly add a CSS vector (Camera or Popcorn)
        // Let's add 1 vector per photo
        const vectorWrapper = document.createElement("div");
        const randomPos = vectorPositions[Math.floor(Math.random() * vectorPositions.length)];
        vectorWrapper.className = `vector-container ${randomPos}`;

        const vectorElement = document.createElement("div");
        const randomVector = vectors[Math.floor(Math.random() * vectors.length)];
        vectorElement.className = randomVector;

        vectorWrapper.appendChild(vectorElement);
        wrapper.appendChild(vectorWrapper);

        // Add everything to the gallery
        gallery.appendChild(wrapper);
    });

    // 2. Intersection Observer to trigger animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the photo is visible
    };

    const photoObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger CSS transition
                entry.target.classList.add('visible');
                // Unobserve so it only animates once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all photo wrappers
    const allWrappers = document.querySelectorAll('.photo-wrapper');
    allWrappers.forEach(wrapper => {
        photoObserver.observe(wrapper);
    });
});

// ── Auto-Scroll Button Logic ──
(function () {
    const btn = document.getElementById('auto-scroll-btn');
    const icon = document.getElementById('scroll-icon');
    const SPEED = 5.0;   // pixels per animation frame (~72px/s at 60fps)
    let rafId = null;
    let isScrolling = false;

    function startScroll() {
        isScrolling = true;
        btn.classList.add('scrolling');
        icon.textContent = '⏸';
        btn.title = 'Pause Scroll';
        tick();
    }

    function stopScroll() {
        isScrolling = false;
        btn.classList.remove('scrolling');
        icon.textContent = '▶';
        btn.title = 'Auto Scroll';
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    function tick() {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 2) {
            // Reached the bottom — reset
            stopScroll();
            return;
        }
        window.scrollBy(0, SPEED);
        rafId = requestAnimationFrame(tick);
    }

    btn.addEventListener('click', () => {
        isScrolling ? stopScroll() : startScroll();
    });

    // Stop auto-scroll if the user manually scrolls
    let lastScrollY = window.scrollY;
    window.addEventListener('wheel', () => { if (isScrolling) stopScroll(); }, { passive: true });
    window.addEventListener('touchmove', () => { if (isScrolling) stopScroll(); }, { passive: true });
    window.addEventListener('keydown', (e) => {
        const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
        if (isScrolling && scrollKeys.includes(e.key)) stopScroll();
    });
}());
