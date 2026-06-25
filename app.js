/**
 * AetherGrocer - Premium Supermarket SPA Application Logic
 */

// ==========================================
// 1. PRODUCT DATABASE
// ==========================================
const PRODUCTS = [
    {
        id: 1,
        name: "Fresh Organic Strawberries",
        category: "produce",
        price: 4.99,
        originalPrice: null,
        rating: 4.8,
        reviews: 96,
        isOrganic: true,
        image: "assets/strawberries.png",
        unit: "1 lb clamshell"
    },
    {
        id: 2,
        name: "Rustic Sourdough Loaf",
        category: "bakery",
        price: 4.80,
        originalPrice: 6.40,
        rating: 4.9,
        reviews: 124,
        isOrganic: false,
        image: "assets/sourdough_bread.png",
        unit: "650g loaf",
        isDeal: true
    },
    {
        id: 3,
        name: "Organic Hass Avocados",
        category: "produce",
        price: 5.99,
        originalPrice: null,
        rating: 4.7,
        reviews: 82,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80",
        unit: "3 pack bag"
    },
    {
        id: 4,
        name: "Butter Croissants",
        category: "bakery",
        price: 3.50,
        originalPrice: null,
        rating: 4.6,
        reviews: 42,
        isOrganic: false,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80",
        unit: "pack of 2"
    },
    {
        id: 5,
        name: "Pasture-Raised Brown Eggs",
        category: "dairy",
        price: 5.29,
        originalPrice: null,
        rating: 4.9,
        reviews: 215,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&w=400&q=80",
        unit: "1 dozen"
    },
    {
        id: 6,
        name: "Grass-Fed Whole Milk",
        category: "dairy",
        price: 4.49,
        originalPrice: null,
        rating: 4.7,
        reviews: 64,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
        unit: "0.5 gallon"
    },
    {
        id: 7,
        name: "Raw Wildflower Honey",
        category: "pantry",
        price: 8.99,
        originalPrice: 10.99,
        rating: 4.9,
        reviews: 88,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80",
        unit: "12 oz jar",
        isDeal: true
    },
    {
        id: 8,
        name: "Cold-Pressed Green Juice",
        category: "beverages",
        price: 6.50,
        originalPrice: null,
        rating: 4.5,
        reviews: 37,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&w=400&q=80",
        unit: "16 oz bottle"
    },
    {
        id: 9,
        name: "Extra Virgin Olive Oil",
        category: "pantry",
        price: 14.99,
        originalPrice: null,
        rating: 4.8,
        reviews: 73,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
        unit: "500 ml glass bottle"
    },
    {
        id: 10,
        name: "Raspberry Ginger Kombucha",
        category: "beverages",
        price: 4.25,
        originalPrice: null,
        rating: 4.4,
        reviews: 29,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=400&q=80",
        unit: "12 oz bottle"
    },
    {
        id: 11,
        name: "French Goat Cheese Log",
        category: "dairy",
        price: 6.99,
        originalPrice: null,
        rating: 4.8,
        reviews: 53,
        isOrganic: false,
        image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=400&q=80",
        unit: "150g roll"
    },
    {
        id: 12,
        name: "Organic Honeycrisp Apples",
        category: "produce",
        price: 3.99,
        originalPrice: 4.99,
        rating: 4.7,
        reviews: 110,
        isOrganic: true,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80",
        unit: "2 lb bag",
        isDeal: true
    }
];

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
let cart = JSON.parse(localStorage.getItem("aether_cart")) || [];
let activeCategory = "all";
let searchQuery = "";
let currentTheme = localStorage.getItem("aether_theme") || "light";
let appliedPromo = null; // Holds { code: "GREEN25", discountType: "percentage", value: 0.25 } or similar

// Promo Codes Dictionary
const PROMO_CODES = {
    "GREEN25": { type: "percentage", value: 0.25 }, // 25% Off
    "FRESH10": { type: "fixed", value: 10.00 }      // $10.00 Off
};

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
// Header
const header = document.getElementById("header");
const themeToggleBtn = document.getElementById("theme-toggle");
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Product Catalog
const productGrid = document.getElementById("product-grid");
const catalogTabs = document.getElementById("catalog-tabs");
const searchInput = document.getElementById("catalog-search");

// Cart Drawer
const cartToggleBtn = document.getElementById("cart-toggle");
const closeCartBtn = document.getElementById("close-cart");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountBadge = document.getElementById("cart-count");

// Cart Summary
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDiscountRow = document.getElementById("discount-row");
const cartDiscountEl = document.getElementById("cart-discount");
const cartTaxEl = document.getElementById("cart-tax");
const cartTotalEl = document.getElementById("cart-total");
const promoInput = document.getElementById("promo-code");
const applyPromoBtn = document.getElementById("apply-promo");

// Checkout Modal & Flow
const checkoutBtn = document.getElementById("btn-to-checkout");
const checkoutModal = document.getElementById("checkout-modal");
const closeModalBtn = document.getElementById("close-modal");

const stepTabShipping = document.getElementById("step-tab-shipping");
const stepTabPayment = document.getElementById("step-tab-payment");
const stepTabConfirmation = document.getElementById("step-tab-confirmation");

const stepShipping = document.getElementById("step-shipping");
const stepPayment = document.getElementById("step-payment");
const stepConfirmation = document.getElementById("step-confirmation");

const shippingForm = document.getElementById("shipping-form");
const paymentForm = document.getElementById("payment-form");

const optCard = document.getElementById("opt-card");
const optDigital = document.getElementById("opt-digital");
const cardInputs = document.getElementById("card-inputs");
const digitalInputs = document.getElementById("digital-inputs");

const btnBackShipping = document.getElementById("btn-back-shipping");
const btnCloseSuccess = document.getElementById("btn-close-success");
const orderRefEl = document.getElementById("order-ref");

// Store Locator
const branchCards = document.querySelectorAll(".branch-card");
const mapMarkers = document.querySelectorAll(".map-marker");

// Weekly Deals
const countdownHours = document.getElementById("hours");
const countdownMinutes = document.getElementById("minutes");
const countdownSeconds = document.getElementById("seconds");


// ==========================================
// 4. CORE CONTROLLERS & FUNCTIONS
// ==========================================

// Initialize Theme
function initTheme() {
    document.body.setAttribute("data-theme", currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    if (currentTheme === "dark") {
        themeToggleBtn.innerHTML = `
            <svg class="moon-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        `;
    } else {
        themeToggleBtn.innerHTML = `
            <svg class="sun-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
        `;
    }
}

// Render Product Catalog
function renderProducts() {
    // Filter Products
    const filtered = PRODUCTS.filter(prod => {
        const matchesCategory = activeCategory === "all" || prod.category === activeCategory;
        const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem;">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-secondary); margin-bottom: 1rem;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <h4 style="font-size: 1.25rem; margin-bottom: 0.5rem;">No items match your criteria</h4>
                <p style="color: var(--text-secondary); font-size: 0.95rem;">Try modifying your search query or selecting another tab.</p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filtered.map(prod => {
        const isProductDeal = prod.originalPrice !== null;
        const priceHTML = isProductDeal 
            ? `$${prod.price.toFixed(2)} <span class="old-price">$${prod.originalPrice.toFixed(2)}</span>`
            : `$${prod.price.toFixed(2)}`;

        return `
            <div class="product-card" data-category="${prod.category}">
                <div class="product-img-wrapper">
                    <img src="${prod.image}" alt="${prod.name}" class="product-img" loading="lazy">
                    <div class="product-tags">
                        ${prod.isOrganic ? '<span class="product-tag organic">Organic</span>' : ''}
                        ${isProductDeal ? '<span class="product-tag deal">Deal</span>' : ''}
                    </div>
                </div>
                <div class="product-details">
                    <span class="product-cat">${prod.category} • ${prod.unit}</span>
                    <h3 class="product-name">${prod.name}</h3>
                    <div class="product-rating">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        <span>${prod.rating} (${prod.reviews} reviews)</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">
                            ${priceHTML}
                        </div>
                        <button class="add-cart-btn" data-id="${prod.id}" aria-label="Add ${prod.name} to cart">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Rebind cart events
    const addButtons = productGrid.querySelectorAll(".add-cart-btn");
    addButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute("data-id"));
            addToCart(id, btn);
        });
    });
}

// Add Item To Cart
function addToCart(productId, elementTriggered = null) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.product.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    updateCart();

    // Visual feedback micro-animation
    if (elementTriggered) {
        elementTriggered.style.transform = "scale(0.85) rotate(90deg)";
        setTimeout(() => {
            elementTriggered.style.transform = "";
        }, 200);

        // Shake the cart button slightly
        cartToggleBtn.classList.add("shake-animation");
        setTimeout(() => cartToggleBtn.classList.remove("shake-animation"), 400);
    }
}

// Change Quantity
function changeQuantity(productId, delta) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.product.id !== productId);
    }
    updateCart();
}

// Remove Item
function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updateCart();
}

// Apply Promo Code
function applyPromo() {
    const code = promoInput.value.trim().toUpperCase();
    if (!code) {
        alert("Please enter a valid coupon code.");
        return;
    }

    if (PROMO_CODES[code]) {
        appliedPromo = {
            code: code,
            ...PROMO_CODES[code]
        };
        updateCart();
        alert(`Promo code '${code}' successfully applied!`);
    } else {
        alert("Invalid promo code. Try 'GREEN25' for 25% off!");
    }
}

// Calculate and Update Cart Details
function updateCart() {
    // Save to localstorage
    localStorage.setItem("aether_cart", JSON.stringify(cart));

    // Badge count
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountBadge.innerText = totalCount;
    if (totalCount > 0) {
        cartCountBadge.style.display = "flex";
    } else {
        cartCountBadge.style.display = "none";
    }

    // Render drawer list
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-state">
                <div class="cart-empty-icon">🛒</div>
                <p>Your shopping cart is empty.</p>
                <p style="font-size: 0.85rem; margin-top: 0.5rem;">Add some organic items to get started!</p>
            </div>
        `;
        cartSubtotalEl.innerText = "$0.00";
        cartDiscountRow.style.display = "none";
        cartTaxEl.innerText = "$0.00";
        cartTotalEl.innerText = "$0.00";
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.product.name}</div>
                <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="changeQuantity(${item.product.id}, -1)">-</button>
                    <span class="qty-num">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.product.id}, 1)">+</button>
                </div>
            </div>
            <div class="remove-item-btn" onclick="removeFromCart(${item.product.id})" aria-label="Remove item">×</div>
        </div>
    `).join("");

    // Calculate financials
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    let discount = 0;

    if (appliedPromo) {
        if (appliedPromo.type === "percentage") {
            discount = subtotal * appliedPromo.value;
        } else if (appliedPromo.type === "fixed") {
            discount = Math.min(subtotal, appliedPromo.value); // Discount can't exceed subtotal
        }
        cartDiscountRow.style.display = "flex";
        cartDiscountEl.innerText = `-$${discount.toFixed(2)}`;
    } else {
        cartDiscountRow.style.display = "none";
    }

    const netAmount = subtotal - discount;
    const tax = netAmount * 0.08; // 8% sales tax
    const shipping = 0.00; // Eco-delivery is free
    const total = netAmount + tax + shipping;

    cartSubtotalEl.innerText = `$${subtotal.toFixed(2)}`;
    cartTaxEl.innerText = `$${tax.toFixed(2)}`;
    cartTotalEl.innerText = `$${total.toFixed(2)}`;
}

// Toggle Cart Drawer
function toggleCart(isOpen) {
    if (isOpen) {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
        document.body.style.overflow = "hidden"; // Disable body scroll
    } else {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
        document.body.style.overflow = ""; // Enable scroll
    }
}

// ==========================================
// 5. CHECKOUT STEP WORKFLOW
// ==========================================
function openCheckout() {
    toggleCart(false); // Close cart
    checkoutModal.classList.add("open");
    cartOverlay.classList.add("open");
    setCheckoutStep("shipping");
}

function closeCheckout() {
    checkoutModal.classList.remove("open");
    cartOverlay.classList.remove("open");
}

function setCheckoutStep(step) {
    // Hide all steps
    stepShipping.classList.remove("active");
    stepPayment.classList.remove("active");
    stepConfirmation.classList.remove("active");

    stepTabShipping.classList.remove("active", "complete");
    stepTabPayment.classList.remove("active", "complete");
    stepTabConfirmation.classList.remove("active", "complete");

    if (step === "shipping") {
        stepShipping.classList.add("active");
        stepTabShipping.classList.add("active");
    } else if (step === "payment") {
        stepPayment.classList.add("active");
        stepTabShipping.classList.add("complete");
        stepTabPayment.classList.add("active");
    } else if (step === "confirmation") {
        stepConfirmation.classList.add("active");
        stepTabShipping.classList.add("complete");
        stepTabPayment.classList.add("complete");
        stepTabConfirmation.classList.add("active");
    }
}


// ==========================================
// 6. MAP INTERACTIVE CONTROLLER
// ==========================================
function selectBranch(branchId) {
    branchCards.forEach(card => card.classList.remove("active"));
    mapMarkers.forEach(marker => marker.classList.remove("active"));

    const selectedCard = document.getElementById(`branch-${branchId}`);
    const selectedMarker = document.getElementById(`marker-${branchId}`);

    if (selectedCard && selectedMarker) {
        selectedCard.classList.add("active");
        selectedMarker.classList.add("active");
        
        // Scroll the selected card into view on mobile if needed
        selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}


// ==========================================
// 7. DEALS COUNTDOWN TIMER
// ==========================================
function updateCountdown() {
    const now = new Date();
    // Set target to end of current day (midnight)
    const target = new Date();
    target.setHours(23, 59, 59, 999);
    
    const diff = target - now;
    if (diff <= 0) {
        // Reset to next 24 hours
        return;
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownHours.innerText = String(hours).padStart(2, "0");
    countdownMinutes.innerText = String(minutes).padStart(2, "0");
    countdownSeconds.innerText = String(seconds).padStart(2, "0");
}


// ==========================================
// 8. EVENT REGISTRATION & BINDING
// ==========================================

// Global Event bindings
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Navigation links highlight on scroll
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 120)) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("href").slice(1) === current) {
            item.classList.add("active");
        }
    });
});

// Mobile menu toggle
menuToggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Theme Switching
themeToggleBtn.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    document.body.setAttribute("data-theme", currentTheme);
    localStorage.setItem("aether_theme", currentTheme);
    updateThemeIcon();
});

// Category Tab clicks
catalogTabs.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
        catalogTabs.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeCategory = tab.getAttribute("data-category");
        renderProducts();
    });
});

// Search input
let searchTimeout;
searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        searchQuery = e.target.value;
        renderProducts();
    }, 250); // Debounce
});

// Cart Drawer open/close
cartToggleBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => {
    toggleCart(false);
    closeCheckout();
});

// Promo code click
applyPromoBtn.addEventListener("click", applyPromo);
promoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") applyPromo();
});

// Make helper functions globally accessible for inline html tags (like qty changing)
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;

// Checkout opening
checkoutBtn.addEventListener("click", openCheckout);
closeModalBtn.addEventListener("click", closeCheckout);

// Checkout Forms Flow
shippingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    setCheckoutStep("payment");
});

btnBackShipping.addEventListener("click", () => {
    setCheckoutStep("shipping");
});

// Toggle card/digital payment inputs
optCard.addEventListener("click", () => {
    optCard.classList.add("selected");
    optDigital.classList.remove("selected");
    cardInputs.style.display = "block";
    digitalInputs.style.display = "none";
});

optDigital.addEventListener("click", () => {
    optDigital.classList.add("selected");
    optCard.classList.remove("selected");
    cardInputs.style.display = "none";
    digitalInputs.style.display = "block";
});

paymentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Simulate placing order
    const submitBtn = document.getElementById("btn-submit-order");
    const originalText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = "Processing Transaction...";

    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = originalText;
        
        // Generate mock order details
        const orderId = `#AG-${Math.floor(100000 + Math.random() * 900000)}`;
        orderRefEl.innerText = orderId;
        
        setCheckoutStep("confirmation");
        
        // Clear Cart
        cart = [];
        appliedPromo = null;
        promoInput.value = "";
        updateCart();
    }, 1500);
});

btnCloseSuccess.addEventListener("click", () => {
    closeCheckout();
});

// Branch list interactive map bindings
branchCards.forEach(card => {
    card.addEventListener("click", () => {
        const id = card.getAttribute("id").split("-")[1];
        selectBranch(id);
    });
});

mapMarkers.forEach(marker => {
    marker.addEventListener("click", () => {
        const id = marker.getAttribute("id").split("-")[1];
        selectBranch(id);
    });
});

// Setup Deal Of the Week oven countdown timer
setInterval(updateCountdown, 1000);
updateCountdown();


// ==========================================
// 9. APP START
// ==========================================
initTheme();
renderProducts();
updateCart();

// CSS animation addition
const styleElement = document.createElement("style");
styleElement.innerHTML = `
@keyframes shake {
    0%, 100% { transform: scale(1.05) rotate(0deg); }
    20%, 60% { transform: scale(1.05) rotate(-10deg); }
    40%, 80% { transform: scale(1.05) rotate(10deg); }
}
.shake-animation {
    animation: shake 0.4s ease;
}
`;
document.head.appendChild(styleElement);
console.log("AetherGrocer system online.");
