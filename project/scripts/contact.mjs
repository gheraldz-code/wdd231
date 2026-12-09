// Contact form submission
import "./main.mjs";

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);

        const contactData = {
            name: formData.get("name").trim(),
            email: formData.get("email").trim(),
            phone: formData.get("phone").trim(),
            requestType: formData.get("request-type"),
            message: formData.get("message").trim(),
            submittedAt: new Date().toISOString()
        };

        // Save submission in Local Storage
        localStorage.setItem(
            "guelyContactSubmission",
            JSON.stringify(contactData)
        );

        // Create URL Search Params
        const params = new URLSearchParams();

        params.set("name", contactData.name);
        params.set("email", contactData.email);
        params.set("phone", contactData.phone);
        params.set("request-type", contactData.requestType);
        params.set("message", contactData.message);

        // Redirect to the confirmation page with form data
        window.location.href = `form-action.html?${params.toString()}`;
    });
}