document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const size = urlParams.get('size') || 'S';
    
    if (productId && window.DuskProducts && window.DuskProducts[productId]) {
        const product = window.DuskProducts[productId];
        
        // Populate elements
        const imageEl = document.getElementById('checkoutProductImage');
        const titleEl = document.getElementById('checkoutProductTitle');
        const priceEl = document.getElementById('checkoutProductPrice');
        const sizeEl = document.getElementById('checkoutProductSize');
        
        if (imageEl) imageEl.src = product.images[0];
        if (titleEl) titleEl.textContent = product.title;
        if (priceEl) priceEl.textContent = product.price;
        if (sizeEl) sizeEl.textContent = `Size: ${size}`;
        
        document.title = `Checkout - ${product.title} | DUSK MNL`;
    } else {
        // Fallback or redirect
        console.error('Product not found for checkout');
    }

    // Payment option toggle
    const paymentOptions = document.querySelectorAll('.payment-option');
    const cardDetails = document.getElementById('cardDetails');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            const radio = option.querySelector('input');
            radio.checked = true;
            
            if (radio.value === 'card') {
                cardDetails.style.display = 'block';
                cardDetails.querySelectorAll('input').forEach(input => input.required = true);
            } else {
                cardDetails.style.display = 'none';
                cardDetails.querySelectorAll('input').forEach(input => input.required = false);
            }
        });
    });

    // Form submission
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your purchase! Your order has been placed.');
            window.location.href = 'index.html';
        });
    }
});
