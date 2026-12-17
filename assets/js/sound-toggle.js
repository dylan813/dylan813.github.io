// Sound buttons turn a film strip video's sound on and off. Videos start muted: browsers autoplay only muted video.
// aria-pressed follows the video itself, so the icon stays right however it is muted (closing a strip mutes it,
// see media-toggle.js).
for (const button of document.querySelectorAll(".sound-toggle")) {
    const video = button.closest(".frame").querySelector("video");

    button.addEventListener("click", () => {
        video.muted = !video.muted;
    });

    video.addEventListener("volumechange", () => {
        button.setAttribute("aria-pressed", String(!video.muted));
    });
}
