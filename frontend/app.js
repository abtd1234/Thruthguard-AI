let currentLanguage = "en";

// PAGE NAVIGATION
function showSection(sectionId) {
    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.hidden = true;
    });

    const target = document.getElementById(sectionId);

    if (target) {
        target.hidden = false;
    }
}

// LANGUAGE SWITCHING
function changeLanguage() {
    currentLanguage = currentLanguage === "en" ? "am" : "en";

    document.querySelectorAll(".en").forEach(element => {
        element.hidden = currentLanguage !== "en";
    });

    document.querySelectorAll(".am").forEach(element => {
        element.hidden = currentLanguage !== "am";
    });

    document.documentElement.lang = currentLanguage;
}

// INITIALIZATION
document.addEventListener("DOMContentLoaded", function() {
    console.log("TRUTHGUARD AI is running.");
});
