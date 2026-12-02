/* =========================
   Product Catalog
========================= */

// HTML elements
const productsContainer = document.querySelector("#products-container");
const categoryFilter = document.querySelector("#category-filter");
const productCount = document.querySelector("#product-count");
const catalogMessage = document.querySelector("#catalog-message");

// Product data
let products = [];

/* =========================
   Fetch Products
========================= */

async function getProducts() {
    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {
        console.error("Error loading products:", error);

        productCount.textContent = "Unable to load products.";
        catalogMessage.textContent =
            "Please try again later. We apologize for the inconvenience.";
    }
}

/* =========================
   Display Products
========================= */

function displayProducts(productList) {

    productsContainer.innerHTML = "";

    productCount.textContent =
        `${productList.length} products found`;

    if (productList.length === 0) {
        catalogMessage.textContent =
            "No products found in this category.";
        return;
    }

    catalogMessage.textContent = "";

    productList.forEach(product => {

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

                <button class="button details-button"
                    data-id="${product.id}">
                    View Details
                </button>
            </div>
        `;

        productsContainer.appendChild(card);
    });
}

/* =========================
   Filter Products
========================= */

categoryFilter.addEventListener("change", () => {

    const selectedCategory = categoryFilter.value;

    const filteredProducts = selectedCategory === "all"
        ? products
        : products.filter(product =>
            product.category === selectedCategory
        );

    displayProducts(filteredProducts);
});

/* =========================
   Initialize Catalog
========================= */

getProducts();