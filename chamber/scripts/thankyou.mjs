/***********************
    Thank You Page
************************/

import {
    displayFooter,
    setupNavigation
} from "./modules/common.mjs";

// Initialize common components
displayFooter();
setupNavigation();

// Get form information from URL parameters
const params = new URLSearchParams(window.location.search);

// Required form fields
const applicationData = [
    {
        label: "First Name",
        value: params.get("firstName")
    },
    {
        label: "Last Name",
        value: params.get("lastName")
    },
    {
        label: "Email Address",
        value: params.get("email")
    },
    {
        label: "Mobile Phone",
        value: params.get("phone")
    },
    {
        label: "Business / Organization",
        value: params.get("organization")
    },
    {
        label: "Application Date",
        value: params.get("timestamp")
    }
];

// Display submitted information
const detailsContainer = document.querySelector("#submission-details");

if (detailsContainer) {
    applicationData.forEach((item) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${item.label}: `;
        paragraph.appendChild(strong);

        if (item.label === "Application Date" && item.value) {
            const date = new Date(item.value);

            paragraph.appendChild(
                document.createTextNode(
                    Number.isNaN(date.getTime())
                        ? item.value
                        : date.toLocaleString()
                )
            );
        } else {
            paragraph.appendChild(
                document.createTextNode(item.value || "Not provided")
            );
        }

        detailsContainer.appendChild(paragraph);
    });
}