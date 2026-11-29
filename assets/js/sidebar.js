// Home icon follows the viewer's local time: living room by day, at night otherwise.
// Loaded in <head> so the time of day is set before the page first renders;
// CSS then shows only the matching icon, with no flash of the other one.
const DAY_START_HOUR = 6;   // 6 AM
const DAY_END_HOUR = 18;    // 6 PM

const hour = new Date().getHours();
const isDay = hour >= DAY_START_HOUR && hour < DAY_END_HOUR;

document.documentElement.dataset.timeOfDay = isDay ? "day" : "night";


// Sidebar stays open across page changes. Without this, clicking a sidebar link loads
// the next page with the sidebar closed until the browser re-detects the mouse over it,
// so it briefly snaps shut and reopens.
const SIDEBAR_OPEN_KEY = "sidebar-open";

let startOpen = false;
try {
    startOpen = sessionStorage.getItem(SIDEBAR_OPEN_KEY) === "yes";
    sessionStorage.removeItem(SIDEBAR_OPEN_KEY);
} catch {
    // Storage blocked: sidebar starts closed, as before
}

if (startOpen) {
    document.documentElement.dataset.sidebar = "open";

    // After the first mouse move the browser knows where the mouse is, so :hover takes over
    document.addEventListener("pointermove", () => {
        delete document.documentElement.dataset.sidebar;
    }, { once: true });
}

// Remember only mouse clicks made while hovering, not keyboard or touch navigation
document.addEventListener("click", (event) => {
    const sidebar = event.target.closest(".sidebar");
    if (!sidebar || !event.target.closest("a") || !sidebar.matches(":hover")) return;

    try {
        sessionStorage.setItem(SIDEBAR_OPEN_KEY, "yes");
    } catch {
        // Storage blocked: next page starts closed
    }
});
