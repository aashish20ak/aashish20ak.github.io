
document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero-content");

    if (hero) {
        hero.classList.add("loaded");
    }

    // Smooth reveal when scrolling
    const sections = document.querySelectorAll("section:not(.hero)");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.15 });

    sections.forEach((section) => {
        observer.observe(section);
    });
});
