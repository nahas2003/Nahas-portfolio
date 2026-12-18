/* ========================== toggle style switcher =========================== */
const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");
function toggleStyleSwitcher() {
    document.querySelector(".style-switcher").classList.toggle("open");
}
if (styleSwitcherToggle) {
    styleSwitcherToggle.addEventListener("click", toggleStyleSwitcher);
    styleSwitcherToggle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleStyleSwitcher();
        }
    });
}
// hide style - switcher on scroll
window.addEventListener("scroll", () => {
    if(document.querySelector(".style-switcher").classList.contains("open"))
    {
        document.querySelector(".style-switcher").classList.remove("open");
    }
})
/* ========================== theme colors =========================== */
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color)
{
    alternateStyles.forEach((style) => {
        if(color === style.getAttribute("title"))
        {
            style.removeAttribute("disabled");
        }
        else
        {
            style.setAttribute("disabled","true");
        }
    })
}
document.querySelectorAll(".style-switcher .colors [data-skin]").forEach((swatch) => {
    const skin = swatch.getAttribute("data-skin");
    swatch.addEventListener("click", () => setActiveStyle(skin));
    swatch.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveStyle(skin);
        }
    });
});
/* ========================== theme light and dark mode =========================== */
const dayNight = document.querySelector(".day-night");
function toggleDayNight() {
    dayNight.querySelector("i").classList.toggle("fa-sun");
    dayNight.querySelector("i").classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
}
if (dayNight) {
    dayNight.addEventListener("click", toggleDayNight);
    dayNight.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleDayNight();
        }
    });
}
window.addEventListener("load", () => {
    if(document.body.classList.contains("dark"))
    {
        dayNight.querySelector("i").classList.add("fa-sun");
    }
    else
    {
        dayNight.querySelector("i").classList.add("fa-moon");
    }
})