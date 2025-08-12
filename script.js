// script.js

document.addEventListener('DOMContentLoaded', () => {

    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('active');

        // Hamburger Animation
        hamburger.classList.toggle('toggle');
        const spans = hamburger.querySelectorAll('span');
        spans[0].classList.toggle('line1');
        spans[1].classList.toggle('line2');
        spans[2].classList.toggle('line3');
    });

    // Close nav when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
                const spans = hamburger.querySelectorAll('span');
                spans[0].classList.remove('line1');
                spans[1].classList.remove('line2');
                spans[2].classList.remove('line3');
            }
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual form submission

        // Simulate form submission
        formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
        formMessage.style.color = '#d87093'; // PaleVioletRed

        // Clear the form fields after a short delay
        setTimeout(() => {
            contactForm.reset();
            formMessage.textContent = '';
        }, 4000);
    });

});