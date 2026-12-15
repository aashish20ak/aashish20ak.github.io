
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


/* =========================
   AUTOMATIC COPYRIGHT YEAR
========================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealGroups = [
    ".section-heading",
    ".about-content",
    ".skill-card",
    ".experience-card",
    ".project-card",
    ".contact-description",
    ".contact-details"
];

revealGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((element, index) => {
        element.setAttribute("data-reveal", "");

        // Reveal cards one after another
        if (
            element.classList.contains("skill-card") ||
            element.classList.contains("project-card")
        ) {
            element.style.setProperty(
                "--reveal-delay",
                `${index * 140}ms`
            );
        }
    });
});


/* =========================
   INTERSECTION OBSERVER
========================= */

const revealElements = document.querySelectorAll("[data-reveal]");

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");

            // Reveal only once
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});
