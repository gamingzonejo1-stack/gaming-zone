/**
 * Gaming Zone - Product Cards Interactive v2.0
 * Performance-optimized: no mousemove tracking
 * Only click-to-navigate and cursor styling
 */

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        // Cursor pointer for the whole card
        card.style.cursor = 'pointer';

        // Full Card Navigation on click
        card.addEventListener('click', (e) => {
            // Don't navigate if user clicked a button or link inside the card
            const interactive = e.target.closest('button, a, .btn-wishlist, .btn-add-cart');
            if (interactive) return;

            // Find the product link inside the card
            const link = card.querySelector('a[href*="/product/"]');
            if (link) {
                window.location.href = link.href;
            }
        });
    });
});
