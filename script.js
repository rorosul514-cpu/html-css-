// Shopping Cart with LocalStorage

let cart = JSON.parse(localStorage.getItem("myCart")) || [];

function saveCart() {
    localStorage.setItem("myCart", JSON.stringify(cart));
    updateCartCount();
}

// Update Cart Number
function updateCartCount() {
    let total = 0;

    cart.forEach(function(item) {
        total += item.quantity;
    });

    document.getElementById("cartCount").textContent = total;
}

// Products
document.querySelectorAll(".card").forEach(function(card) {

    const plus = card.querySelector(".plus");
    const minus = card.querySelector(".minus");
    const quantity = card.querySelector(".quantity span");
    const addCart = card.querySelector(".add-cart");

    if (plus && minus && quantity && addCart) {

        // Increase Quantity
        plus.onclick = function() {
            quantity.textContent = Number(quantity.textContent) + 1;
        };

        // Decrease Quantity
        minus.onclick = function() {
            let value = Number(quantity.textContent);

            if (value > 1) {
                quantity.textContent = value - 1;
            }
        };

        // Add To Cart
        addCart.onclick = function() {

            const name = card.querySelector("h3").textContent;
            const price = card.querySelector("p").textContent;
            const image = card.querySelector("img").src;
            const amount = Number(quantity.textContent);

            let existingProduct = cart.find(function(item) {
                return item.name === name;
            });

            if (existingProduct) {
                existingProduct.quantity += amount;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: amount
                });
            }

            saveCart();

            alert("Added to cart successfully! ❤️");
        };
    }
});


// Show Category
function showCategory(category, button) {

    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        if (card.dataset.category === category) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });

    document.querySelectorAll(".category-btn").forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}


// Contact Popup
function openContact() {
    document.getElementById("contactPopup").style.display = "flex";
}

function closeContact() {
    document.getElementById("contactPopup").style.display = "none";
}


// Load Saved Cart
updateCartCount();