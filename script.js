
// =====================================
// 1. SCROLL REVEAL ANIMATION
// =====================================

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(el => {
    revealObserver.observe(el);
});



// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const open = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.innerHTML = open ? "&times;" : "&#9776;";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.innerHTML = "&#9776;";

        });

    });
}


// =====================================
// 3. AUTOMATIC FOOTER YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
