(() => {
    const root = document.documentElement;
    const storageKey = "site-theme";

    try {
        if (localStorage.getItem(storageKey) === "dark") {
            root.dataset.theme = "dark";
        }
    } catch {
        // Use the default theme if storage is unavailable.
    }

    document.addEventListener("DOMContentLoaded", () => {
        const toggle = document.querySelector(".theme-toggle");
        const icon = toggle.querySelector("span");

        function updateToggle() {
            const dark = root.dataset.theme === "dark";
            toggle.setAttribute("aria-pressed", String(dark));
            icon.textContent = dark ? "\u2600\uFE0E" : "\u263E";
        }

        updateToggle();
        toggle.hidden = false;

        toggle.addEventListener("click", () => {
            const theme = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = theme;
            updateToggle();

            try {
                localStorage.setItem(storageKey, theme);
            } catch {
                // Keep the current page usable if storage is unavailable.
            }
        });
    });
})();
