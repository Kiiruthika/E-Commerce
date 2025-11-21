// Sample product data with tiered pricing
const products = [
    {
        id: 1,
        name: "Professional Wireless Headphones",
        category: "Electronics",
        description: "High-quality wireless headphones with noise cancellation",
        basePrice: 199.99,
        image: "🎧",
        pricingTiers: {
            standard: 199.99,
            bronze: 189.99,
            silver: 175.99,
            gold: 159.99
        },
        moq: 50
    },
    {
        id: 2,
        name: "Ergonomic Office Chair",
        category: "Furniture",
        description: "Premium ergonomic chair with lumbar support",
        basePrice: 349.99,
        image: "💺",
        pricingTiers: {
            standard: 349.99,
            bronze: 332.49,
            silver: 307.99,
            gold: 279.99
        },
        moq: 25
    },
    {
        id: 3,
        name: "Smart Fitness Tracker",
        category: "Electronics",
        description: "Advanced fitness tracker with heart rate monitoring",
        basePrice: 79.99,
        image: "⌚",
        pricingTiers: {
            standard: 79.99,
            bronze: 75.99,
            silver: 70.39,
            gold: 63.99
        },
        moq: 100
    },
    {
        id: 4,
        name: "Organic Cotton T-Shirts (Pack of 12)",
        category: "Apparel",
        description: "Sustainable organic cotton t-shirts in assorted colors",
        basePrice: 149.99,
        image: "👕",
        pricingTiers: {
            standard: 149.99,
            bronze: 142.49,
            silver: 131.99,
            gold: 119.99
        },
        moq: 10
    },
    {
        id: 5,
        name: "Stainless Steel Water Bottles",
        category: "Accessories",
        description: "Insulated stainless steel bottles, 32oz",
        basePrice: 24.99,
        image: "💧",
        pricingTiers: {
            standard: 24.99,
            bronze: 23.74,
            silver: 21.99,
            gold: 19.99
        },
        moq: 200
    },
    {
        id: 6,
        name: "Wireless Phone Chargers",
        category: "Electronics",
        description: "Fast-charging wireless pads with LED indicator",
        basePrice: 39.99,
        image: "⚡",
        pricingTiers: {
            standard: 39.99,
            bronze: 37.99,
            silver: 35.19,
            gold: 31.99
        },
        moq: 150
    }
];

// Cart and application state
let cart = [];
let currentTier = 'standard';
const discountRates = {
    standard: 0,
    bronze: 0.05,
    silver: 0.12,
    gold: 0.20
};

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const floatingCart = document.getElementById('floatingCart');
const closeCart = document.getElementById('closeCart');
const productSelect = document.getElementById('productSelect');
const quantityInput = document.getElementById('quantityInput');
const tierSelect = document.getElementById('tierSelect');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    displayProducts();
    populateProductSelect();
    updateCartUI();
    initializeAnimations();
}

function setupEventListeners() {
    // Cart functionality
    floatingCart.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    
    // Calculator functionality
    productSelect.addEventListener('change', updateCalculator);
    quantityInput.addEventListener('input', updateCalculator);
    tierSelect.addEventListener('change', updateCalculator);
    
    // Close cart when clicking outside
    document.addEventListener('click', function(event) {
        if (!cartSidebar.contains(event.target) && 
            !floatingCart.contains(event.target) && 
            cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    });
    
    // Navigation smooth scroll
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animate-able elements
    document.querySelectorAll('.animate-slide-up, .animate-fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

function displayProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card animate-slide-up';
        productCard.innerHTML = `
            <div class="product-image">
                <span style="font-size: 3rem;">${product.image}</span>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-pricing">
                    <div class="price-tiers">
                        <div class="tier-price">MOQ: ${product.moq} units</div>
                        <div class="tier-price">Standard: $${product.pricingTiers.standard}</div>
                        <div class="tier-price highlight">Gold Tier: $${product.pricingTiers.gold}</div>
                    </div>
                    <div class="base-price">$${product.basePrice}</div>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i>
                    Add to Bulk Order
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function populateProductSelect() {
    productSelect.innerHTML = '<option>Select a product</option>';
    
    products.forEach(product => {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = `${product.name} - $${product.basePrice}`;
        productSelect.appendChild(option);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1,
            currentPrice: getTierPrice(product, currentTier)
        });
    }
    
    updateCartUI();
    showCartNotification();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    cartItems.innerHTML = '';
    let subtotal = 0;
    let totalDiscount = 0;
    
    cart.forEach(item => {
        const itemPrice = getTierPrice(item, currentTier);
        const itemTotal = itemPrice * item.quantity;
        subtotal += item.basePrice * item.quantity;
        totalDiscount += (item.basePrice - itemPrice) * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <span>${item.image}</span>
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${itemPrice.toFixed(2)} each</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: auto; color: var(--error-red);">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Update cart totals
    const total = subtotal - totalDiscount;
    
    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartDiscount').textContent = `-$${totalDiscount.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
    
    // Show/hide floating cart
    floatingCart.style.display = cart.length > 0 ? 'flex' : 'none';
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
}

function showCartNotification() {
    floatingCart.style.animation = 'bounce 0.5s ease';
    setTimeout(() => {
        floatingCart.style.animation = '';
    }, 500);
}

function getTierPrice(product, tier) {
    return product.pricingTiers[tier] || product.basePrice;
}

function updateCalculator() {
    const selectedProductId = parseInt(productSelect.value);
    const quantity = parseInt(quantityInput.value) || 0;
    const selectedTier = tierSelect.value;
    
    const product = products.find(p => p.id === selectedProductId);
    
    if (product && quantity > 0) {
        const unitPrice = getTierPrice(product, selectedTier);
        const discount = discountRates[selectedTier] * 100;
        const totalPrice = unitPrice * quantity;
        
        document.getElementById('unitPrice').textContent = `$${unitPrice.toFixed(2)}`;
        document.getElementById('displayQuantity').textContent = quantity;
        document.getElementById('discountAmount').textContent = `${discount}%`;
        document.getElementById('totalPrice').textContent = `$${totalPrice.toFixed(2)}`;
    } else {
        document.getElementById('unitPrice').textContent = '$0.00';
        document.getElementById('displayQuantity').textContent = '0';
        document.getElementById('discountAmount').textContent = '0%';
        document.getElementById('totalPrice').textContent = '$0.00';
    }
}

// Add bounce animation for cart
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 20%, 60%, 100% { transform: translateY(0) scale(1); }
        40% { transform: translateY(-10px) scale(1.1); }
        80% { transform: translateY(-5px) scale(1.05); }
    }
`;
document.head.appendChild(style);