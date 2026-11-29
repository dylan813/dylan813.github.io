// Home icon follows the viewer's local time: living room by day, at night otherwise.
const DAY_START_HOUR = 6;   // 6 AM
const DAY_END_HOUR = 18;    // 6 PM

const hour = new Date().getHours();
const isDay = hour >= DAY_START_HOUR && hour < DAY_END_HOUR;

document.querySelector(".home-icon").src = isDay
    ? "assets/blocks/block-living-room-day.png"
    : "assets/blocks/block-living-room-night.png";
