let cart = JSON.parse(localStorage.getItem("nammaHeritageCart")) || [];


// =========================
// ADD TO CART
// =========================

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productCard = button.closest(".product-card");

        const name = productCard.querySelector("h3").innerText;
        const priceText = productCard.querySelector("h4").innerText;

        const price = Number(
            priceText.replace("₹", "").replace(",", "").trim()
        );

        const image = productCard.querySelector("img").getAttribute("src");


        const existingProduct = cart.find(function (item) {
            return item.name === name;
        });


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });

        }


        saveCart();

        updateCartCount();

        alert(name + " added to cart!");

    });

});


// =========================
// SAVE CART
// =========================

function saveCart() {

    localStorage.setItem(
        "nammaHeritageCart",
        JSON.stringify(cart)
    );

}


// =========================
// CART COUNT
// =========================

function updateCartCount() {

    const cartElements = document.querySelectorAll(".cart span");

    let totalQuantity = 0;

    cart.forEach(function (item) {
        totalQuantity += item.quantity;
    });


    cartElements.forEach(function (element) {

        element.innerText = "Cart (" + totalQuantity + ")";

    });

}


// =========================
// CART BUTTON
// =========================

const cartButtons = document.querySelectorAll(".cart");

cartButtons.forEach(function (cartButton) {

    cartButton.addEventListener("click", function () {

        window.location.href = "cart.html";

    });

});


// =========================
// DISPLAY CART
// =========================

function displayCart() {

    const cartItemsContainer =
        document.querySelector(".cart-items");

    if (!cartItemsContainer) {
        return;
    }


    cartItemsContainer.innerHTML = "";


    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add some traditional products to your cart.</p>
                <a href="product.html">
                    Continue Shopping
                </a>
            </div>
        `;

        updateSummary();

        return;

    }


    cart.forEach(function (item, index) {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-image">

                <img src="${item.image}"
                     alt="${item.name}">

            </div>


            <div class="cart-item-details">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    Traditional product from Kumbakonam.
                </p>

                <h4>
                    ₹${item.price}
                </h4>

            </div>


            <div class="cart-quantity">

                <button class="quantity-btn decrease">
                    −
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button class="quantity-btn increase">
                    +
                </button>

            </div>


            <div class="cart-item-total">

                <strong>
                    ₹${item.price * item.quantity}
                </strong>

            </div>


            <button class="remove-cart">
                Remove
            </button>

        `;


        // Decrease

        cartItem
            .querySelector(".decrease")
            .addEventListener("click", function () {

                if (item.quantity > 1) {

                    item.quantity--;

                } else {

                    cart.splice(index, 1);

                }

                saveCart();

                displayCart();

                updateCartCount();

            });


        // Increase

        cartItem
            .querySelector(".increase")
            .addEventListener("click", function () {

                item.quantity++;

                saveCart();

                displayCart();

                updateCartCount();

            });


        // Remove

        cartItem
            .querySelector(".remove-cart")
            .addEventListener("click", function () {

                cart.splice(index, 1);

                saveCart();

                displayCart();

                updateCartCount();

            });


        cartItemsContainer.appendChild(cartItem);

    });


    updateSummary();

}


// =========================
// UPDATE SUMMARY
// =========================

function updateSummary() {

    const subtotalElement =
        document.querySelector(".summary-row strong");

    const totalElement =
        document.querySelector(".summary-total strong");


    if (!subtotalElement || !totalElement) {
        return;
    }


    let subtotal = 0;


    cart.forEach(function (item) {

        subtotal += item.price * item.quantity;

    });


    let delivery = subtotal > 0 ? 50 : 0;

    let total = subtotal + delivery;


    subtotalElement.innerText =
        "₹" + subtotal;


    totalElement.innerText =
        "₹" + total;

}


// =========================
// RUN CART FUNCTIONS
// =========================

updateCartCount();

displayCart();
