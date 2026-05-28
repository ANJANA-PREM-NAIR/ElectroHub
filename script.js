function goToProducts() {
    window.location.href = "products.html";
}

function addToCart(name, price, image) {

    localStorage.setItem("productName", name);
    localStorage.setItem("productPrice", price);
    localStorage.setItem("productImage", image);

    window.location.href = "cart.html";
}

function loadCart() {

    const name = localStorage.getItem("productName");
    const price = localStorage.getItem("productPrice");
    const image = localStorage.getItem("productImage");

    const cartContainer = document.getElementById("cart-container");

    cartContainer.innerHTML = `

        <div class="cart-item">

            <img src="${image}">

            <div>

                <h2>${name}</h2>

                <h3>Price: $${price}</h3>

                <h3>GST: $50</h3>

                <h2>Total: $${parseInt(price)+50}</h2>

                <button class="checkout-btn" onclick="goToCheckout()">
                    Proceed to Checkout
                </button>

            </div>

        </div>
    `;
}

function goToCheckout() {
    window.location.href = "checkout.html";
}

function placeOrder(method) {

    document.getElementById("success-message").innerHTML = `

        <div class="success-message">

            <h2>Order Placed Successfully!</h2>

            <p>Payment Method: ${method}</p>

            <p>Thank you for shopping with ElectroHub.</p>

            <button class="back-btn" onclick="backToProducts()">
                Back to Products
            </button>

        </div>
    `;
}

function backToProducts() {
    window.location.href = "products.html";
}