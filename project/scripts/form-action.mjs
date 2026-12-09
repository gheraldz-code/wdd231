// Display contact form submission
import "./main.mjs";

const confirmationMessage = document.querySelector("#confirmation-message");

// Read form data from URL Search Params
const params = new URLSearchParams(window.location.search);

const name = params.get("name");
const email = params.get("email");
const phone = params.get("phone");
const requestType = params.get("request-type");
const message = params.get("message");

if (confirmationMessage && name && email && requestType && message) {
    confirmationMessage.innerHTML = `
        <h2>Thank you, <span id="customer-name"></span>!</h2>
        <p>Your message has been successfully received.</p>

        <div class="submission-details">
            <h3>Your Submitted Information</h3>
            <p><strong>Name:</strong> <span id="submitted-name"></span></p>
            <p><strong>Email:</strong> <span id="submitted-email"></span></p>
            <p><strong>Phone:</strong> <span id="submitted-phone"></span></p>
            <p><strong>Request Type:</strong> <span id="submitted-type"></span></p>
            <p><strong>Message:</strong></p>
            <p id="submitted-message"></p>
        </div>

        <p>We appreciate your interest in Guely Studio!</p>
    `;

    document.querySelector("#customer-name").textContent = name;
    document.querySelector("#submitted-name").textContent = name;
    document.querySelector("#submitted-email").textContent = email;
    document.querySelector("#submitted-phone").textContent =
        phone || "Not provided";
    document.querySelector("#submitted-type").textContent = requestType;
    document.querySelector("#submitted-message").textContent = message;

    // Remove saved submission from Local Storage
    localStorage.removeItem("guelyContactSubmission");

} else if (confirmationMessage) {
    confirmationMessage.innerHTML = `
        <h2>No recent submission found.</h2>
        <p>If you would like to contact us, please use our contact form.</p>
        <a href="contact.html">Go to Contact Page</a>
    `;
}