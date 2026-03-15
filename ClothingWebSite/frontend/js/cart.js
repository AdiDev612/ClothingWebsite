// ============================================
// DUSK MNL — Cart Management Utility
// ============================================

const CART_STORAGE_KEY = 'dusk_cart';

/**
 * Retrieve the current cart from localStorage
 * @returns {Array} Array of cart items
 */
function getCart() {
    const cartJson = localStorage.getItem(CART_STORAGE_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
}

/**
 * Save the cart to localStorage
 * @param {Array} cart - The cart array to save
 */
function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    // Dispatch a custom event so other parts of the app can react to cart changes
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
}

/**
 * Add a product to the cart
 * @param {Object} product - The product object to add
 * @param {string} product.id - Product ID
 * @param {string} product.title - Product Name
 * @param {string} product.price - Product Price (string with currency symbol)
 * @param {string} product.image - Image URL
 * @param {string} product.size - Selected size
 * @param {number} product.quantity - Quantity to add
 */
function addToCart(product) {
    const cart = getCart();
    
    // Check if item with same ID and SIZE already exists
    const existingItemIndex = cart.findIndex(item => 
        item.id === product.id && item.size === product.size
    );

    if (existingItemIndex > -1) {
        // Increment quantity
        cart[existingItemIndex].quantity += product.quantity;
    } else {
        // Add new item
        cart.push(product);
    }

    saveCart(cart);
}

/**
 * Remove an item from the cart
 * @param {string} productId - ID of the product
 * @param {string} size - Size of the product
 */
function removeFromCart(productId, size) {
    let cart = getCart();
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart(cart);
}

/**
 * Update the quantity of a specific item in the cart
 * @param {string} productId - ID of the product
 * @param {string} size - Size of the product
 * @param {number} newQuantity - The new quantity value
 */
function updateCartQuantity(productId, size, newQuantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId && item.size === size);
    
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        saveCart(cart);
    }
}

/**
 * Get total count of items in cart
 * @returns {number}
 */
function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Get subtotal price of cart items
 * @returns {number}
 */
function getCartSubtotal() {
    return getCart().reduce((sum, item) => {
        const price = parseFloat(item.price.replace(/[^\d.]/g, ''));
        return sum + (price * item.quantity);
    }, 0);
}

/**
 * Show a pop notification (toast)
 * @param {string} message - Message to display
 * @param {boolean} isError - Whether it's an error notification
 */
function showNotification(message, isError = false) {
    let toast = document.getElementById('duskToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'duskToast';
        toast.className = 'dusk-toast';
        document.body.appendChild(toast);
    }

    toast.className = `dusk-toast ${isError ? 'dusk-toast--error' : ''}`;
    toast.innerHTML = `
        <div class="dusk-toast__icon">
            ${isError ? 
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>' : 
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
            }
        </div>
        <span class="dusk-toast__message">${message}</span>
    `;

    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Export for use in other scripts if needed (though we're using global scope in this project)
window.CartUtils = {
    getCart,
    saveCart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartCount,
    getCartSubtotal,
    showNotification
};
