// ==========================================
// API URLs (Live Backend)
const API_URL = 'https://sweet-crumbs-bakery.hostless.app/api/menu';
const ORDER_URL = 'https://sweet-crumbs-bakery.hostless.app/api/orders';

// APNA WHATSAPP NUMBER YAHAN DALEIN
const MY_WHATSAPP_NUMBER = "923447550794"; 
// ==========================================

let cart = JSON.parse(localStorage.getItem('sweetCrumbsCart')) || [];
let userReviews = JSON.parse(localStorage.getItem('sweetCrumbsReviews')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const loadingElement = document.getElementById('loading');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutTotal = document.getElementById('checkout-total');

// Mobile Menu Elements
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ==========================================
// 1. FETCH & DISPLAY MENU
// ==========================================
const fetchMenu = async () => {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();
        loadingElement.style.display = 'none';
        displayProducts(result.data);
    } catch (error) {
        loadingElement.innerHTML = `<span style="color: red;">Failed to load menu. Please check connection.</span>`;
    }
};

const displayProducts = (products) => {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card fade-in">
            <img src="images/${product.image}" alt="${product.name}" class="product-image" loading="lazy" decoding="async" onerror="this.src='https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop'">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <span class="product-unit">${product.unit}</span>
                
                <button class="add-to-cart" onclick="addToCart('${product._id}', '${product.name}', ${product.price}, '${product.image}')">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
};

// ==========================================
// 2. CART LOGIC
// ==========================================
window.addToCart = (id, name, price, image) => {
    const existingItem = cart.find(item => item.productId === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ productId: id, name: name, price: price, image: image, quantity: 1 });
    }
    updateCartUI();
    showToast(`${name} added to cart!`);
};

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    if(toast && toastMsg) {
        toastMsg.innerText = message;
        toast.classList.add('show'); 
        setTimeout(() => { toast.classList.remove('show'); }, 3000);
    }
}

const updateCartUI = () => {
    localStorage.setItem('sweetCrumbsCart', JSON.stringify(cart));
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="images/${item.image}" class="cart-item-img" loading="lazy" decoding="async" onerror="this.src='https://via.placeholder.com/60'">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <div class="cart-item-qty">
                    <button onclick="updateCartQty('${item.productId}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQty('${item.productId}', 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart('${item.productId}')">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerText = totalAmount.toFixed(2);
    checkoutTotal.innerText = totalAmount.toFixed(2);
};

window.updateCartQty = (id, change) => {
    const item = cart.find(item => item.productId === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) { cart = cart.filter(i => i.productId !== id); }
        updateCartUI();
    }
};

window.removeFromCart = (id) => {
    cart = cart.filter(item => item.productId !== id);
    updateCartUI();
};

// ==========================================
// 3. CART OPEN/CLOSE
// ==========================================
document.getElementById('cart-btn').addEventListener('click', () => {
    cartSidebar.classList.add('active'); 
    cartOverlay.classList.add('active');
});
const closeCart = () => {
    cartSidebar.classList.remove('active'); 
    cartOverlay.classList.remove('active');
};
document.getElementById('close-cart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ==========================================
// 4. CHECKOUT & WHATSAPP
// ==========================================
document.getElementById('checkout-btn').addEventListener('click', () => {
    if(cart.length === 0) return alert("Your cart is empty! Please add items first.");
    closeCart();
    checkoutModal.classList.add('active');
});
document.getElementById('close-checkout').addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

document.getElementById('order-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const btn = document.getElementById('place-order-btn');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    const orderData = {
        customerName: name, phone: phone, address: address,
        items: cart.map(item => ({ productId: item.productId, quantity: item.quantity })),
        totalAmount: totalAmount
    };

    try {
        const response = await fetch(ORDER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        if (response.ok) {
            let waMessage = `*New Order Alert!* 🛍️%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Address:* ${address}%0A%0A*Items:*%0A`;
            cart.forEach(item => {
                waMessage += `- ${item.name} (x${item.quantity}) = $${(item.price * item.quantity).toFixed(2)}%0A`;
            });
            waMessage += `%0A*Total: $${totalAmount.toFixed(2)}*`;

            window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${waMessage}`, '_blank');
            alert('🎉 Order Placed! Redirecting to WhatsApp to confirm.');
            
            cart = [];
            updateCartUI();
            checkoutModal.classList.remove('active');
            e.target.reset();
        } else {
            alert('Failed to place order. Please try again.');
        }
    } catch (error) {
        console.error(error);
        alert('Server error. Please check your connection.');
    } finally {
        btn.innerHTML = 'Place Order';
        btn.disabled = false;
    }
});

// ==========================================
// 5. CONTACT FORM
// ==========================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    let waMessage = `*New Inquiry from Website* 💌%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Message:* ${message}`;
    window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${waMessage}`, '_blank');
    alert('Redirecting to WhatsApp to send your message!');
    e.target.reset();
});

// ==========================================
// 6. REVIEWS SYSTEM
// ==========================================
document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reviewName').value;
    const stars = parseInt(document.getElementById('reviewStars').value);
    const text = document.getElementById('reviewText').value;

    const newReview = { name, stars, text };
    userReviews.unshift(newReview); 
    localStorage.setItem('sweetCrumbsReviews', JSON.stringify(userReviews));
    
    displayDynamicReviews(); 
    e.target.reset();
    showToast('Thank you for your review!');
});

const displayDynamicReviews = () => {
    const reviewGrid = document.getElementById('reviews-grid-container');
    const existingDynamic = document.querySelectorAll('.dynamic-review');
    existingDynamic.forEach(el => el.remove());

    let html = '';
    userReviews.forEach(review => {
        let starsHtml = '';
        for(let i=0; i<5; i++) {
            if(i < review.stars) starsHtml += '<i class="fa-solid fa-star"></i>';
            else starsHtml += '<i class="fa-regular fa-star"></i>';
        }
        html += `
            <div class="review-card dynamic-review fade-in">
                <div class="stars">${starsHtml}</div>
                <p>"${review.text}"</p>
                <h4>- ${review.name}</h4>
            </div>
        `;
    });
    reviewGrid.insertAdjacentHTML('afterbegin', html);
};

// ==========================================
// 7. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    fetchMenu();
    updateCartUI();
    displayDynamicReviews(); 
});