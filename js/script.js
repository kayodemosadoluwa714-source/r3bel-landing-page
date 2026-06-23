// ==================== CART SYSTEM ====================
let cart = [];

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartCount();
    showMiniCart();
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showMiniCart() {
    const miniCart = document.getElementById('mini-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div style="padding:12px 0; border-bottom:1px solid #333;">
                <strong>${item.name}</strong> × ${item.quantity} — ₦${(item.price * item.quantity).toLocaleString()}
            </div>
        `;
    });

    cartTotalEl.textContent = total.toLocaleString();
    miniCart.style.display = 'block';
}

function payWithPaystack() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    alert("✅ Payment flow is working!");
    cart = [];
    updateCartCount();
    document.getElementById('mini-cart').style.display = 'none';
}

// ==================== PRODUCTS WITH IMAGE PATHS ====================
const products = [
    { 
        id: 1, 
        name: "Blackout Classic", 
        price: 18500, 
        img: "images/r3bel-image.jpg" 
    },
    { 
        id: 2, 
        name: "Rebel Camo", 
        price: 22000, 
        img: "images/r3b3l-image.jpg" 
    },
    { 
        id: 3, 
        name: "Signature Red", 
        price: 20000, 
        img: "images/rebel-image.jpg" 
    }
];

// Render Products
const productsContainer = document.getElementById('products');
products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-img" style="background-image: url('${product.img}')"></div>
        <h3>${product.name}</h3>
        <p>₦${product.price.toLocaleString()}</p>
        <button class="btn primary add-to-cart">Add to Cart</button>
    `;
    card.querySelector('.add-to-cart').addEventListener('click', () => addToCart(product));
    productsContainer.appendChild(card);
});

// Open Mini Cart
document.getElementById('cart-icon').addEventListener('click', showMiniCart);

// Close mini cart when clicking outside
document.addEventListener('click', (e) => {
    const miniCart = document.getElementById('mini-cart');
    if (miniCart && !e.target.closest('.mini-cart') && !e.target.closest('.cart-icon')) {
        miniCart.style.display = 'none';
    }
});