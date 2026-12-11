// Media buttons show and hide the film strip named by their aria-controls.
// Videos in the strip play while it is open and pause when it closes.
for (const button of document.querySelectorAll(".media-toggle")) {
    const strip = document.getElementById(button.getAttribute("aria-controls"));
    const videos = strip.querySelectorAll("video");

    button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!open));
        strip.hidden = open;

        for (const video of videos) {
            if (open) {
                video.pause();
            } else {
                video.play();
            }
        }
    });
}
