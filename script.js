
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        menuToggle.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}


/* =========================================
   2. DARK MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("websiteTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀";
    } else {
        themeToggle.textContent = "☾";
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const darkMode =
            document.body.classList.contains("dark-mode");

        themeToggle.textContent = darkMode ? "☀" : "☾";

        localStorage.setItem(
            "websiteTheme",
            darkMode ? "dark" : "light"
        );
    });
}


/* =========================================
   3. SCROLL PROGRESS BAR
========================================= */

const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
    if (!scrollProgress) return;

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);

updateScrollProgress();


/* =========================================
   4. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("is-visible");
    });
}


/* =========================================
   5. BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =========================================
   6. GALLERY LIGHTBOX
========================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

const galleryImages = document.querySelectorAll(
    '[data-lightbox="true"]'
);

galleryImages.forEach(function (item) {
    item.addEventListener("click", function () {
        if (!lightbox || !lightboxImage) return;

        const image = item.querySelector("img");

        if (!image) return;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        if (lightboxCaption) {
            const caption = item.querySelector(
                ".gallery-caption p, .gallery-item p"
            );

            lightboxCaption.textContent = caption
                ? caption.textContent
                : image.alt;
        }

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});


function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});


/* =========================================
   7. HOMEPAGE TYPING ANIMATION
========================================= */

const typingText = document.querySelector(".typing-text");

if (typingText) {
    const words = [
        "a little about me.",
        "my life journey.",
        "my memories.",
        "my story."
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, characterIndex);

        let speed = deleting ? 50 : 100;

        if (!deleting && characterIndex === currentWord.length) {
            deleting = true;
            speed = 1400;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}


/* =========================================
   8. CONTACT FORM DEMO
========================================= */

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (formNote) {
            formNote.textContent =
                "Thank you for your message! This is a demo form and is not connected to email yet.";
        }

        contactForm.reset();
    });
}


/* =========================================
   9. CURRENT YEAR IN FOOTER
========================================= */

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});
