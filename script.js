
// 1. Dynamic Greeting

const greetingText = document.querySelector(".welcome");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greetingText.textContent = "GOOD MORNING! WELCOME TO MY PORTFOLIO";
} else if (currentHour < 17) {
    greetingText.textContent = "GOOD AFTERNOON! WELCOME TO MY PORTFOLIO";
} else {
    greetingText.textContent = "GOOD EVENING! WELCOME TO MY PORTFOLIO";
}


// 2. Mobile Navigation Menu

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// 3. Contact Form

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    formMessage.textContent =
        "Thank you, " + name + "! Your message was received in this demo.";

    contactForm.reset();

});
