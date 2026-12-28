const nav = document.querySelector("nav");
const toggle = document.querySelector(".toggle");
toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", nav.classList.toggle("open"));
});
nav.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
});

const buttons = document.querySelectorAll(".filters button");
buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(b => b.classList.toggle("active", b === button));
    const f = button.dataset.filter;
    document.querySelectorAll(".dish").forEach(card => {
        card.hidden = f !== "all" && card.dataset.category !== f;
    });
}));

const form = document.querySelector("form");
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
form.elements.Date.min = now.toISOString().slice(0, 10);
form.addEventListener("submit", event => {
    event.preventDefault();
    const body = [...new FormData(form)].map(([k, v]) => k + ": " + v).join("\n");
    location.href = "mailto:laasgeelrestaurant@gmail.com?subject=Table%20reservation&body=" + encodeURIComponent(body);
});