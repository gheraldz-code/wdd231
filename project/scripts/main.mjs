/* =========================
   Navigation Menu
========================= */

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", String(!isExpanded));
        menuButton.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );

        navigation.classList.toggle("open");
    });

    // Close the menu when a navigation link is selected
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        });
    });
}

/* =========================
   Current Year
========================= */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* =========================
   Featured Products
========================= */

const featuredContainer = document.querySelector("#featured-products");

async function getFeaturedProducts() {

    if (!featuredContainer) return;

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const products = await response.json();

        const featuredProducts = products.slice(0, 3);

        featuredContainer.innerHTML = "";

        featuredProducts.forEach(product => {

            const card = document.createElement("article");
            card.classList.add("product-card");

            card.innerHTML = `
                <img src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    width="400"
                    height="400">

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p class="product-category">${product.category}</p>
                </div>
            `;

            featuredContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading featured products:", error);

        featuredContainer.textContent =
            "Featured products are temporarily unavailable.";
    }
}

getFeaturedProducts();