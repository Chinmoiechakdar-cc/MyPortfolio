
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const result = document.getElementById("result");

        if (name === "" || email === "" || message === "") {

            result.textContent = "Please fill in all fields.";

        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            result.textContent = "Please enter a valid email.";

        } else {

            result.textContent = "Thank you! Your form is valid.";

            contactForm.reset();
        }

    });
}
