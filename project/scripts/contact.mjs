// Contact form submission
const contactForm = document.querySelector("#contact-form");

const formMessage = document.querySelector("#form-message");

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

        localStorage.setItem(
            "guelyContactSubmission",
            JSON.stringify(contactData)
        );

        window.location.href = "form-action.html";
    });
}