
function updateCart() {
    const container = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    container.innerHTML = cart.map(item => {
        const price = item.price * 0.75;
        const subtotal = price * item.quantity;

        total += subtotal;
        count += item.quantity;

        return `
            <div class="cart-item">

                <strong>${item.name}</strong>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <strong>${item.quantity}</strong>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <span class="item-price">
                    Rs. ${subtotal.toLocaleString()}
                </span>

            </div>
        `;
    }).join("");

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-total").textContent =
        "Total: Rs. " + total.toLocaleString();
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function checkout() {
    const message = document.getElementById("success-message");

    if (cart.length === 0) {
        message.className = "success-message show";
        message.style.background = "#fee2e2";
        message.style.color = "#991b1b";
        message.textContent = "Your cart is empty! Add products first.";
        return;
    }

    const orderId = "KS" + Date.now().toString().slice(-6);

    message.className = "success-message show";
    message.style.background = "#d1fae5";
    message.style.color = "#065f46";

    message.innerHTML = `
        <h2>✓ Order Successful!</h2>
        <p>Thank you for shopping with KapilStore.</p>
        <p>Your order ID: ${orderId}</p>
        <p>Your order has been placed successfully!</p>
    `;

    cart = [];
    updateCart();

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}



const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 3000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 5000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Laptop",
        price: 85000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        id: 4,
        name: "Camera",
        price: 45000,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 5,
        name: "Running Shoes",
        price: 6000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 6,
        name: "Backpack",
        price: 2500,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 7,
        name: "Gaming Controller",
        price: 4500,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500"
    },
    {
        id: 8,
        name: "Sunglasses",
        price: 1800,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

let cart = [];

function displayProducts(items) {
    const container = document.getElementById("products");

    container.innerHTML = items.map(product => {
        const discountedPrice = product.price * 0.75;

        return `
            <div class="product">
                <span class="discount">25% OFF</span>

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="old-price">
                    Rs. ${product.price.toLocaleString()}
                </p>

                <p class="new-price">
                    Rs. ${discountedPrice.toLocaleString()}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    }).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    container.innerHTML = cart.map(item => {
        const price = item.price * 0.75;
        const subtotal = price * item.quantity;

        total += subtotal;
        count += item.quantity;

        return `
            <div class="cart-item">
                <span>${item.name}</span>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <strong>Rs. ${subtotal.toLocaleString()}</strong>
            </div>
        `;
    }).join("");

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-total").textContent =
        "Total: Rs. " + total.toLocaleString();
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function showCart() {
    document.getElementById("cart-section").scrollIntoView({
        behavior: "smooth"
    });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at KapilStore!");

    cart = [];
    updateCart();
}

document.getElementById("search").addEventListener("input", function() {
    const keyword = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(filtered);
});

displayProducts(products);
updateCart();
