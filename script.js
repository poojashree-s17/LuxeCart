
// Welcome Message
console.log("Welcome to LuxeCart!");

// Navigation Links
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("You clicked: " + link.textContent);

    });

});


// Feature Cards
const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const featureName = card.querySelector("h3").textContent;

        alert("You selected: " + featureName);

    });

});



/* ABOUT PAGE */

const aboutCards = document.querySelectorAll(".about-grid .about-card");

aboutCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const cardName = card.querySelector("h3").textContent;

        alert("You selected: " + cardName);

    });

});




/* CONTACT PAGE */

// Select Support Cards
const supportCards = document.querySelectorAll(".support-card");
const issueType = document.getElementById("issueType");

supportCards.forEach(function(card) {

    card.addEventListener("click", function() {

        issueType.value = card.dataset.topic;

    });

});

// Contact Form Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customerName").value;

        alert("Thank you, " + customerName +
              "! Your request has been submitted.");

        contactForm.reset();

    });

}




/* COLLECTIONS PAGE */

// Collection Card Interaction
const collectionCards =
    document.querySelectorAll(".collection-card");

collectionCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const collectionName =
            card.querySelector("h3").textContent;

        alert("You selected: " + collectionName);

    });

});



/* SHOP PAGE */

// Search and Category Filter

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const shopProducts = document.querySelectorAll(".product-card");
const noProducts = document.getElementById("noProducts");

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    shopProducts.forEach(function(product) {

        const productName =
            product.querySelector("h3").textContent.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesSearch = productName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === productCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "block";
            visibleCount++;
        } else {
            product.style.display = "none";
        }

    });

    noProducts.style.display =
        visibleCount === 0 ? "block" : "none";
}

if (searchInput && categoryFilter) {

    searchInput.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

}

// Add to Cart Button

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName =
            button.parentElement.querySelector("h3").textContent;

        alert(productName + " added to cart!");

    });

});
