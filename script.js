
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");

// Open and close mobile navigation
menu.addEventListener("click", function() {
    navbar.classList.toggle("open");

    if (navbar.classList.contains("open")) {
        menu.textContent = "✕";
    } else {
        menu.textContent = "☰";
    }
});

// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("open");
        menu.textContent = "☰";
    });
});

// Welcome message in browser console
console.log("Welcome to Danica's Portfolio!");

// CLICKABLE PROJECT DETAILS

const projects = [
    {
        icon: "💻",
        title: "Personal Portfolio",
        description:
            "This is my personal portfolio website. " +
            "It was created using HTML, CSS, and JavaScript. " +
            "It showcases my personal information, skills, " +
            "interests, and projects."
    },

    {
        icon: "🔐",
        title: "Smart Pass Log Sheet",
        description:
            "This is our research project about a biometric-enabled " +
            "digital facility pass system for Children of Fatima " +
            "School Inc. Senior High School Mabalacat. " +
            "It aims to improve the recording and monitoring " +
            "of student movements using fingerprint technology."
    },

    {
        icon: "✦",
        title: "Patterns and Geometry",
        description:
            "This project explores mathematical patterns such as " +
            "spirals, fractals, symmetry, and tessellations. " +
            "It demonstrates how mathematics can be seen " +
            "in art, nature, and everyday objects."
    }
];

function showProject(index) {

    const project = projects[index];

    document.getElementById("modalIcon").textContent =
        project.icon;

    document.getElementById("modalTitle").textContent =
        project.title;

    document.getElementById("modalDescription").textContent =
        project.description;

    document.getElementById("projectModal")
        .classList.add("active");
}

function closeProject() {

    document.getElementById("projectModal")
        .classList.remove("active");
}

// CLOSE WHEN CLICKING OUTSIDE THE POPUP

document.getElementById("projectModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeProject();
        }

    });

// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeProject();
    }

});
