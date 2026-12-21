
// Show a welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to the Roobaroo Cafe website!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Button interaction
const exploreButton = document.querySelector('.btn');

exploreButton.addEventListener('click', function () {
    console.log("Exploring the Roobaroo Cafe menu!");
});
