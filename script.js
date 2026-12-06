// Palm Valley Animal Society Website

console.log("Palm Valley Animal Society website loaded!");

// Contact Form
const contactForm = document.getElementById("contactForm");

// Clear confirmation message when visitor starts typing
if (contactForm) {
    contactForm.addEventListener("input", function() {

        const formMessage = document.getElementById("formMessage");

        formMessage.textContent = "";
        formMessage.classList.remove("text-success");

    });
}

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

// Get information entered into the form
const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const subject = document.getElementById("subject").value;
const message = document.getElementById("message").value;
   
// Create a JavaScript object to store visitor information
const visitor = {
    name: name,
    email: email,
    subject: subject,
    message: message
};

// Save visitor information using Session Storage
sessionStorage.setItem("visitorName", visitor.name);
sessionStorage.setItem("visitorEmail", visitor.email);
sessionStorage.setItem("visitorSubject", visitor.subject);
sessionStorage.setItem("visitorMessage", visitor.message);

// Display confirmation message
const formMessage = document.getElementById("formMessage");

formMessage.textContent = "Thank you, " + name + "! Your message has been received.";

formMessage.classList.add("text-success");

// Clear the form after submission
contactForm.reset();

    });
}

