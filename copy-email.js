// Email button copies the address to the clipboard instead of opening a mail app.
const COPIED_MS = 2000;     // how long "Copied!" shows before the label returns

const button = document.querySelector(".copy-email");
const label = button.textContent;
let resetTimer;

button.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(button.dataset.email);
    } catch {
        // Clipboard blocked: show the address so it can be copied by hand
        button.textContent = button.dataset.email;
        return;
    }

    button.textContent = "Copied!";

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { button.textContent = label; }, COPIED_MS);
});
