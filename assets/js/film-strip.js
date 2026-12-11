// Film strips scroll sideways with the mouse wheel: down moves to later frames (right), up to earlier (left).
// The page never scrolls while the pointer is over a strip, even at either end. Zooming still works.
// Only on mouse and trackpad devices: on phones the page scrolls as usual and sideways swipes move the strip.
const LINE_PX = 16;                                     // pixels per wheel line, for browsers that report lines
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
