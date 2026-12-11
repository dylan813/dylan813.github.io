// Media buttons show and hide the film strip named by their aria-controls.
// Videos in the strip start and stop on their own as they become visible (see film-strip.js).
for (const button of document.querySelectorAll(".media-toggle")) {
    const strip = document.getElementById(button.getAttribute("aria-controls"));

    button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!open));
        strip.hidden = open;
    });
}
