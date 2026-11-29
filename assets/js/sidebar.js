// Home icon follows the viewer's local time: living room by day, at night otherwise.
// Loaded in <head> so the time of day is set before the page first renders;
// CSS then shows only the matching icon, with no flash of the other one.
const DAY_START_HOUR = 6;   // 6 AM
const DAY_END_HOUR = 18;    // 6 PM

const hour = new Date().getHours();
const isDay = hour >= DAY_START_HOUR && hour < DAY_END_HOUR;

document.documentElement.dataset.timeOfDay = isDay ? "day" : "night";
