// Film strips scroll sideways with the mouse wheel: down moves to later frames (right), up to earlier (left).
// The page never scrolls while the pointer is over a strip, even at either end. Zooming still works.
// Only on mouse and trackpad devices: on phones the page scrolls as usual and sideways swipes move the strip.
//
// Videos in a strip play only while at least PLAY_VISIBLE of each is on screen, counting both page and
// strip scrolling. A closed strip counts as not visible, so its videos pause.
const LINE_PX = 16;                                     // pixels per wheel line, for browsers that report lines
const PLAY_VISIBLE = 7 / 8;
const MOUSE_DEVICE = window.matchMedia("(hover: hover) and (pointer: fine)");

// Pixels per wheel delta unit, by WheelEvent.deltaMode
function deltaUnit(event, frames) {
    if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
        return LINE_PX;
    }
    if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
        return frames.clientWidth;
    }
    return 1;
}

const playWhenVisible = new IntersectionObserver((entries) => {
    for (const { target: video, intersectionRatio } of entries) {
        if (intersectionRatio >= PLAY_VISIBLE) {
            video.play().catch(() => {});               // rejects if paused before it starts: expected, not an error
        } else {
            video.pause();
        }
    }
}, { threshold: PLAY_VISIBLE });

for (const video of document.querySelectorAll(".film-strip video")) {
    playWhenVisible.observe(video);
}

// Listens on the whole strip, its dark edge included; scrolls the row of frames inside it.
for (const strip of document.querySelectorAll(".film-strip")) {
    const frames = strip.querySelector(".film-strip-frames");

    strip.addEventListener("wheel", (event) => {
        if (!MOUSE_DEVICE.matches) {
            return;
        }
        if (event.ctrlKey) {
            return;                                     // Ctrl + wheel and trackpad pinch: leave zooming to the browser
        }

        event.preventDefault();
        frames.scrollLeft += (event.deltaX + event.deltaY) * deltaUnit(event, frames);    // trackpads send both
    }, { passive: false });
}
