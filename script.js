
/* ==================================
   1. THEME MANAGEMENT
================================== */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

const preferredDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const initialTheme = savedTheme ||
    (preferredDark ? "dark" : "light");

document.documentElement.setAttribute(
    "data-theme",
    initialTheme
);

updateThemeIcon(initialTheme);


function updateThemeIcon(theme) {

    if (theme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }

}


themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

    updateThemeIcon(newTheme);

});


/* ==================================
   2. MOBILE NAVIGATION
================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


/* Close navigation after clicking a link */

const navigationItems =
    document.querySelectorAll(".nav-links a");

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    });

});


/* ==================================
   3. SCROLL REVEAL ANIMATION
================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (reduceMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

} else {

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    revealElements.forEach(element => {
        observer.observe(element);
    });

}


/* ==================================
   4. UPDATE COPYRIGHT YEAR
================================== */

// Footer currently uses a fixed author credit.
// Add further interactive features here when needed.