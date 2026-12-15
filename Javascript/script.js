
// SELECT ELEMENTS
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// DARK / LIGHT MODE
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "🌙" : "☀️";

    localStorage.setItem("portfolioTheme", isLight ? "light" : "dark");

});

// RESTORE SAVED THEME
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
}

// MOBILE MENU
menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuBtn.textContent = isOpen ? "✕" : "☰";

});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";

    });

});

// AUTOMATIC CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

    // Always start from Home when page reloads
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
    if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });
});