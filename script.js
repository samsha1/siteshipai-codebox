const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Toggle mobile menu
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// Simple form submission feedback
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent actual submission
    const submitButton = contactForm.querySelector('.btn-submit');
    submitButton.textContent = 'Message Sent!';
    setTimeout(() => {
        submitButton.textContent = 'Send Message';
        contactForm.reset();
    }, 3000);
});