// Display contact form submission
const confirmationMessage = document.querySelector("#confirmation-message");

const savedSubmission = localStorage.getItem("guelyContactSubmission");

if (confirmationMessage && savedSubmission) {
    const contactData = JSON.parse(savedSubmission);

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

    document.querySelector("#customer-name").textContent = contactData.name;
    document.querySelector("#submitted-name").textContent = contactData.name;
    document.querySelector("#submitted-email").textContent = contactData.email;
    document.querySelector("#submitted-phone").textContent =
        contactData.phone || "Not provided";
    document.querySelector("#submitted-type").textContent =
        contactData.requestType;
    document.querySelector("#submitted-message").textContent =
        contactData.message;

    localStorage.removeItem("guelyContactSubmission");

} else if (confirmationMessage) {
    confirmationMessage.innerHTML = `
        <h2>No recent submission found.</h2>
        <p>If you would like to contact us, please use our contact form.</p>
        <a href="contact.html">Go to Contact Page</a>
    `;
}