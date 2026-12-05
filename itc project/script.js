
// PRODUCT INFORMATION
const products = {
    headphones: {
        name: "Wireless Headphones",
        category: "TECH ACCESSORIES",
        price: "₱1,299",
        image: "wirelessheadphone.avif",
        description: "Enjoy your music with these stylish wireless headphones."
    },

    shoes: {
        name: "Everyday Sneakers",
        category: "FASHION",
        price: "₱1,599",
        image: "shoes.avif",
        description: "Comfortable sneakers perfect for everyday use."
    },

    watch: {
        name: "Classic Watch",
        category: "ACCESSORIES",
        price: "₱899",
        image: "watch.avif",
        description: "A classic watch that matches your everyday style."
    },

    backpack: {
        name: "Daily Backpack",
        category: "DAILY ESSENTIALS",
        price: "₱750",
        image: "backpack.avif",
        description: "A practical backpack for school, work, and travel."
    }
};

// POPUP ELEMENTS
const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");

const modalCategory = document.getElementById("modalCategory");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalMessage = document.getElementById("modalMessage");

const closeModal = document.getElementById("closeModal");
const addToCart = document.getElementById("addToCart");
const buyNow = document.getElementById("buyNow");

let cartCount = 0;
let selectedProduct = null;

// OPEN PRODUCT POPUP
document.querySelectorAll("[data-product]").forEach(item => {

    item.addEventListener("click", function(event) {
        event.preventDefault();

        selectedProduct = products[this.dataset.product];

        if (!selectedProduct) return;

        modalImage.src = selectedProduct.image;
        modalImage.alt = selectedProduct.name;

        modalCategory.textContent = selectedProduct.category;
        modalName.textContent = selectedProduct.name;
        modalPrice.textContent = selectedProduct.price;
        modalDescription.textContent = selectedProduct.description;

        modalMessage.textContent = "";

        modal.classList.add("show");
    });

});

// CLOSE POPUP
closeModal.addEventListener("click", function() {
    modal.classList.remove("show");
});

// CLOSE WHEN CLICKING OUTSIDE
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});

// ADD TO CART
addToCart.addEventListener("click", function() {

    if (!selectedProduct) return;

    cartCount++;

    const cartNumber = document.querySelector(".cart-link span");

    if (cartNumber) {
        cartNumber.textContent = cartCount;
    }

    modalMessage.textContent = "✓ Product added to cart!";

});

// BUY NOW
buyNow.addEventListener("click", function() {

    if (!selectedProduct) return;

    modalMessage.textContent =
        "Thank you! Checkout feature coming soon.";

});
