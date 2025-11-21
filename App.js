import React, { useState, useEffect } from 'react';
import './App.css';

const products = [
    // Same product data as above
];

const discountRates = {
    standard: 0,
    bronze: 0.05,
    silver: 0.12,
    gold: 0.20
};

function App() {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [currentTier, setCurrentTier] = useState('standard');
    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState(100);
    const [calculatorTier, setCalculatorTier] = useState('standard');

    useEffect(() => {
        initializeAnimations();
    }, []);

    const initializeAnimations = () => {
        // Animation logic would be implemented with CSS-in-JS or a library like Framer Motion
    };

    const getTierPrice = (product, tier) => {
        return product.pricingTiers[tier] || product.basePrice;
    };

    const addToCart = (productId) => {
        const product = products.find(p => p.id === productId);
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === productId);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevCart, {
                    ...product,
                    quantity: 1,
                    currentPrice: getTierPrice(product, currentTier)
                }];
            }
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, change) => {
        setCart(prevCart => {
            return prevCart.map(item =>
                item.id === productId
                    ? { ...item, quantity: Math.max(0, item.quantity + change) }
                    : item
            ).filter(item => item.quantity > 0);
        });
    };

    const calculateCartTotal = () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.basePrice * item.quantity), 0);
        const totalDiscount = cart.reduce((sum, item) => 
            sum + ((item.basePrice - getTierPrice(item, currentTier)) * item.quantity), 0
        );
        return {
            subtotal,
            totalDiscount,
            total: subtotal - totalDiscount
        };
    };

    const calculateProductTotal = () => {
        if (!selectedProduct) return { unitPrice: 0, discount: 0, total: 0 };
        
        const product = products.find(p => p.id === parseInt(selectedProduct));
        const unitPrice = getTierPrice(product, calculatorTier);
        const discount = discountRates[calculatorTier] * 100;
        const total = unitPrice * quantity;
        
        return { unitPrice, discount, total };
    };

    const cartTotal = calculateCartTotal();
    const productTotal = calculateProductTotal();

    return (
        <div className="App">
            {/* Navigation */}
            <nav className="navbar">
                <div className="nav-container">
                    <div className="nav-logo">
                        <div className="logo-icon">
                            <i className="fas fa-handshake"></i>
                        </div>
                        <span>B2B Connect<span className="logo-pro">Pro</span></span>
                    </div>
                    <div className="nav-menu">
                        <a href="#dashboard" className="nav-link active">Dashboard</a>
                        <a href="#products" className="nav-link">Products</a>
                        <a href="#pricing" className="nav-link">Pricing Tiers</a>
                        <a href="#orders" className="nav-link">Orders</a>
                        <a href="#analytics" className="nav-link">Analytics</a>
                    </div>
                    <div className="nav-actions">
                        <div className="notification-bell">
                            <i className="fas fa-bell"></i>
                            <span className="notification-count">3</span>
                        </div>
                        <div className="user-profile">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="Profile" />
                            <span>Business Account</span>
                            <i className="fas fa-chevron-down"></i>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content - Same structure as HTML but with React components */}
            {/* ... Other sections ... */}

            {/* Products Grid */}
            <section id="products" className="products-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Wholesale Products</h2>
                        <div className="search-filter">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input type="text" placeholder="Search products..." />
                            </div>
                            <select className="category-filter">
                                <option>All Categories</option>
                                <option>Electronics</option>
                                <option>Home & Garden</option>
                                <option>Fashion</option>
                                <option>Sports</option>
                            </select>
                        </div>
                    </div>

                    <div className="products-grid">
                        {products.map(product => (
                            <div key={product.id} className="product-card animate-slide-up">
                                <div className="product-image">
                                    <span style={{fontSize: '3rem'}}>{product.image}</span>
                                </div>
                                <div className="product-info">
                                    <div className="product-category">{product.category}</div>
                                    <h3 className="product-title">{product.name}</h3>
                                    <p className="product-description">{product.description}</p>
                                    <div className="product-pricing">
                                        <div className="price-tiers">
                                            <div className="tier-price">MOQ: {product.moq} units</div>
                                            <div className="tier-price">Standard: ${product.pricingTiers.standard}</div>
                                            <div className="tier-price highlight">Gold Tier: ${product.pricingTiers.gold}</div>
                                        </div>
                                        <div className="base-price">${product.basePrice}</div>
                                    </div>
                                    <button 
                                        className="add-to-cart-btn"
                                        onClick={() => addToCart(product.id)}
                                    >
                                        <i className="fas fa-cart-plus"></i>
                                        Add to Bulk Order
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cart Sidebar */}
            <div className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
                <div className="cart-header">
                    <h3>Bulk Order Cart</h3>
                    <button className="close-cart" onClick={() => setIsCartOpen(false)}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-image">
                                <span>{item.image}</span>
                            </div>
                            <div className="cart-item-details">
                                <div className="cart-item-title">{item.name}</div>
                                <div className="cart-item-price">${getTierPrice(item, currentTier).toFixed(2)} each</div>
                                <div className="cart-item-quantity">
                                    <button className="quantity-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button className="quantity-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                                    <button 
                                        className="quantity-btn" 
                                        onClick={() => removeFromCart(item.id)}
                                        style={{marginLeft: 'auto', color: 'var(--error-red)'}}
                                    >
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="cart-footer">
                    <div className="cart-summary">
                        <div className="summary-item">
                            <span>Subtotal:</span>
                            <span>${cartTotal.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-item">
                            <span>Volume Discount:</span>
                            <span>-${cartTotal.totalDiscount.toFixed(2)}</span>
                        </div>
                        <div className="summary-item total">
                            <span>Total:</span>
                            <span>${cartTotal.total.toFixed(2)}</span>
                        </div>
                    </div>
                    <button className="checkout-btn">Proceed to Bulk Order</button>
                </div>
            </div>

            {/* Floating Cart Button */}
            {cart.length > 0 && (
                <div className="floating-cart" onClick={() => setIsCartOpen(true)}>
                    <i className="fas fa-shopping-cart"></i>
                    <span className="cart-count">
                        {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                </div>
            )}
        </div>
    );
}

export default App;