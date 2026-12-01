import { discoverPlaces } from "../data/discover.mjs";
import { displayFooter, setupNavigation } from "./modules/common.mjs";

// Initialize shared page features
displayFooter();
setupNavigation();

// Generate discover cards
function displayDiscoverPlaces(places) {
    const discoverGrid = document.querySelector("#discover-grid");

    places.forEach((place, index) => { // for the images
        const card = document.createElement("article");
        card.classList.add("discover-card", `card-${index + 1}`);

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");
        const image = document.createElement("img");
        image.src = place.image;
        image.alt = place.name;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image); // put the image

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("button"); // here only the buttons are added
        button.type = "button";
        button.textContent = "Learn More"; // the caption

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        discoverGrid.appendChild(card);
    });
}

// Display visitor message based on last visit
function displayVisitMessage() {
    const visitMessage = document.querySelector("#visit-message");
    const lastVisit = localStorage.getItem("lastVisit");
    const currentVisit = Date.now();

    if (!lastVisit) {
        visitMessage.textContent =
            "Welcome! Let us know if you have any questions.";
    } else {
        const daysBetween = Math.floor(
            (currentVisit - Number(lastVisit)) / (1000 * 60 * 60 * 24)
        );

        if (daysBetween < 1) {
            visitMessage.textContent = "Back so soon! Awesome!";
        } else {
            visitMessage.textContent =
                `You last visited ${daysBetween} days ago.`;
        }
    }

    localStorage.setItem("lastVisit", currentVisit);
}

// Display page content
displayDiscoverPlaces(discoverPlaces);
displayVisitMessage();