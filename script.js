document.addEventListener("DOMContentLoaded", function() {

    // Mobile Navigation Toggle
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));

    // Simple form submission handler
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const name = this.name.value;
            // You can add more complex validation here
            if (name.trim() === "") {
                alert("Please enter your name.");
                return;
            }

            // Create a simple "alert" to simulate form submission
            alert(`Thank you for your message, ${name}! We will get back to you soon.`);

            // Clear the form fields after submission
            this.reset();
        });
    }

});