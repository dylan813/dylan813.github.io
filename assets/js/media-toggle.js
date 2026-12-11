// Media buttons show and hide the film strip named by their aria-controls.
// On first open, each video loads just enough to show its first frame, so no frame is ever blank.
// Closing resets the strip, so every open looks like the first: scrolled to the start, videos at their first frame.
// Videos start and stop on their own as they become visible (see film-strip.js).
for (const button of document.querySelectorAll(".media-toggle")) {
    const strip = document.getElementById(button.getAttribute("aria-controls"));
    const frames = strip.querySelector(".film-strip-frames");
    const videos = strip.querySelectorAll("video");

    button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "true";

        if (open) {
            frames.scrollLeft = 0;                      // before hiding: a hidden strip cannot scroll
            for (const video of videos) {
                video.pause();
                video.currentTime = 0;
            }
        }

        button.setAttribute("aria-expanded", String(!open));
        strip.hidden = open;

        for (const video of videos) {
            video.preload = "metadata";                 // was "none": nothing loads until the strip is opened
        }
    });
}
