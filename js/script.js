// Mobile Menu
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cart System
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
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function showMiniCart() {
    const miniCart = document.getElementById('mini-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>₦${item.price} × ${item.quantity}</small>
                </div>
                <div>
                    <span>₦${(item.price * item.quantity).toLocaleString()}</span>
                    <button onclick="removeFromCart(${index})" style="color:#ff4444; margin-left:12px;">×</button>
                </div>
            </div>
        `;
    });

    cartTotalEl.textContent = total.toLocaleString();
    miniCart.style.display = 'block';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    showMiniCart();
}

// Paystack Integration (Your Key)
function payWithPaystack() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let handler = PaystackPop.setup({
        key: 'pk_test_0db63477a5e34bd570280d04711efe4ff479ecff',
        email: 'kayodemosadoluwa714@gmail.com',
        amount: totalAmount * 100,
        currency: "NGN",
        ref: 'R3BEL-' + Math.floor(Math.random() * 1000000000),
        callback: function(response) {
            alert('🎉 Payment Successful! Reference: ' + response.reference);
            cart = [];
            updateCartCount();
            document.getElementById('mini-cart').style.display = 'none';
        },
        onClose: function() {
            alert('Transaction cancelled.');
        }
    });

    handler.openIframe();
}

// Sample Products
const products = [
    { id: 1, name: "Blackout Classic", price: 18500, img: "https://picsum.photos/id/1015/600/600" },
    { id: 2, name: "Rebel Camo", price: 22000, img: "https://picsum.photos/id/201/600/600" },
    { id: 3, name: "Signature Red", price: 20000, img: "https://picsum.photos/id/237/600/600" }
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

// Close cart when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.mini-cart') && !e.target.closest('.cart-icon')) {
        document.getElementById('mini-cart').style.display = 'none';
    }
});