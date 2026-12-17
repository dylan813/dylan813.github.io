// Media buttons show and hide the film strip named by their aria-controls.
// On first open, each video loads just enough to show its first frame, so no frame is ever blank.
// Every open looks like the first: scrolled to the start, videos at their first frame.
// The strip is reset only while it is off screen. Rewinding or scrolling a visible strip makes videos redraw,
// briefly showing the loading hourglass behind them.
// Videos start and stop on their own as they become visible (see film-strip.js).
for (const button of document.querySelectorAll(".media-toggle")) {
    const strip = document.getElementById(button.getAttribute("aria-controls"));
    const frames = strip.querySelector(".film-strip-frames");
    const videos = strip.querySelectorAll("video");

    button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!open));
        strip.hidden = open;

        if (open) {
            for (const video of videos) {               // closed: rewind and mute out of sight
                video.pause();
                video.currentTime = 0;
                video.muted = true;
            }
            return;
        }

        frames.scrollLeft = 0;                          // opened: a hidden strip cannot scroll, so scroll back here,
                                                        // before the strip is first drawn
        for (const video of videos) {
            video.preload = "metadata";                 // was "none": nothing loads until the strip is opened
        }
    });
}
