const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const backTop = document.getElementById("back-top");

menuBtn.addEventListener("click", () => {
    const abierto = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", abierto);
});

document.querySelectorAll(".nav-links a").forEach(enlace => {
    enlace.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

window.addEventListener("scroll", () => {
    backTop.classList.toggle("visible", window.scrollY > 500);
});

backTop.addEventListener("click", () => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
        top: 0,
        behavior: reducir ? "auto" : "smooth"
    });
});

document.getElementById("year").textContent = new Date().getFullYear();
