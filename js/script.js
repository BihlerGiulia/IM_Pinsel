const modeButton = document.querySelector(".mode-button");

// Gespeicherten Modus beim Laden der Seite wiederherstellen
const savedMode = localStorage.getItem("mode");

if (savedMode === "dark") {
    document.body.classList.add("dark-mode");
    modeButton.textContent = "Light Mode";
} else {
    document.body.classList.remove("dark-mode");
    modeButton.textContent = "Dark Mode";
}

// Modus beim Klick wechseln und speichern
modeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        modeButton.textContent = "Light Mode";
        localStorage.setItem("mode", "dark");
    } else {
        modeButton.textContent = "Dark Mode";
        localStorage.setItem("mode", "light");
    }
});