/* =========================
   Product Catalog
========================= */
import "./main.mjs";

// HTML elements
const productsContainer = document.querySelector("#products-container");
const categoryFilter = document.querySelector("#category-filter");
const productCount = document.querySelector("#product-count");
const catalogMessage = document.querySelector("#catalog-message");
const productDialog = document.querySelector("#product-dialog");
const dialogDetails = document.querySelector("#dialog-details");
const closeDialog = document.querySelector("#close-dialog");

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
   Product Details Dialog
========================= */

function showProductDetails(productId) {

    const product = products.find(item =>
        item.id === Number(productId)
    );

    if (!product) return;

    dialogDetails.innerHTML = `
        <h2 id="dialog-title">${product.name}</h2>

        <p class="product-category">${product.category}</p>

        <p>${product.description}</p>

        <h3>Materials</h3>
        <p>${product.materials}</p>

        <h3>Customization</h3>
        <p>${product.customization}</p>
    `;

    productDialog.showModal();
}

/* =========================
   Open Product Dialog (for all of them)
========================= */

productsContainer.addEventListener("click", event => {

    if (event.target.classList.contains("details-button")) {

        const productId = event.target.dataset.id;

        showProductDetails(productId);
    }
});

/* =========================
   Close Product Dialog
========================= */

closeDialog.addEventListener("click", () => {
    productDialog.close();
});

productDialog.addEventListener("click", event => {

    if (event.target === productDialog) {
        productDialog.close();
    }
});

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