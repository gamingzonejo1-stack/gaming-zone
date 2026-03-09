// ============================================
// MODERN CART ICON SYSTEM
// Advanced cart functionality with preview
// ============================================

(function() {
  'use strict';

  let cartData = {
    items: [],
    total: 0,
    count: 0
  };

  // Initialize cart system
  function initCartSystem() {
    const cartIcon = document.getElementById('cart-fab');
    if (!cartIcon) return;

    // FORCE cart icon to be visible and properly positioned
    forceCartIconPosition(cartIcon);

    // Load cart data
    loadCartData();
    
    // Setup click handler
    setupCartClickHandler(cartIcon);
    
    // Setup hover preview (desktop only)
    if (window.innerWidth >= 768) {
      setupCartPreview(cartIcon);
    }
    
    // Update cart badge periodically
    setInterval(loadCartData, 5000);
    
    // Continuously ensure cart icon stays fixed
    setInterval(() => forceCartIconPosition(cartIcon), 1000);
  }

  // Force cart icon to viewport-fixed position
  function forceCartIconPosition(cartIcon) {
    if (!cartIcon) return;
    
    // Ensure it's in body
    if (cartIcon.parentElement !== document.body) {
      document.body.appendChild(cartIcon);
    }
    
    // Force inline styles - highest priority
    const isRTL = document.documentElement.dir === 'rtl' || document.body.dir === 'rtl';
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth <= 1024;
    
    cartIcon.style.cssText = `
      position: fixed !important;
      ${isRTL ? 'right' : 'left'}: ${isMobile ? '20px' : isTablet ? '25px' : '30px'} !important;
      ${isRTL ? 'left' : 'right'}: auto !important;
      bottom: ${isMobile ? '20px' : isTablet ? '25px' : '30px'} !important;
      top: auto !important;
      width: ${isMobile ? '58px' : isTablet ? '60px' : '64px'} !important;
      height: ${isMobile ? '58px' : isTablet ? '60px' : '64px'} !important;
      z-index: 999999 !important;
      display: flex !important;
      visibility: visible !important;
      opacity: 1 !important;
      pointer-events: auto !important;
      margin: 0 !important;
      padding: 0 !important;
      transform: none !important;
    `;
  }

  // Load cart data from server
  function loadCartData() {
    fetch('/cart/count')
      .then(res => res.json())
      .then(data => {
        if (data && data.success) {
          updateCartBadge(data.count || 0);
        }
      })
      .catch(err => console.error('Cart load error:', err));

    // Load full cart data for preview
    fetch('/cart/data')
      .then(res => res.json())
      .then(data => {
        if (data && data.success) {
          cartData = {
            items: data.items || [],
            total: data.total || 0,
            count: data.count || 0
          };
          updateCartPreview();
        }
      })
      .catch(() => {
        // Endpoint might not exist, that's okay
      });
  }

  // Update cart badge
  function updateCartBadge(count) {
    const badge = document.getElementById('floating-cart-badge');
    const cartIcon = document.getElementById('cart-fab');
    
    if (badge) {
      if (count > 0) {
        badge.textContent = count > 99 ? '99+' : count;
        badge.style.display = 'flex';
        badge.classList.add('badge-pulse');
        setTimeout(() => badge.classList.remove('badge-pulse'), 600);
      } else {
        badge.style.display = 'none';
        badge.textContent = '0';
      }
    }

    // Animate cart icon when count changes
    if (cartIcon && count > 0) {
      cartIcon.classList.add('cart-bounce');
      setTimeout(() => cartIcon.classList.remove('cart-bounce'), 600);
    }
  }

  // Setup click handler
  function setupCartClickHandler(cartIcon) {
    let clickTimeout;
    
    cartIcon.addEventListener('click', function(e) {
      // On mobile, always go to cart page
      if (window.innerWidth < 768) {
        return; // Let default link behavior work
      }

      // On desktop, toggle preview on click
      e.preventDefault();
      
      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        toggleCartPreview();
      }, 200);
    });

    // Double click to go to cart page
    cartIcon.addEventListener('dblclick', function(e) {
      e.preventDefault();
      clearTimeout(clickTimeout);
      window.location.href = '/cart';
    });
  }

  // Setup hover preview (desktop only)
  function setupCartPreview(cartIcon) {
    let previewTimeout;
    
    cartIcon.addEventListener('mouseenter', function() {
      clearTimeout(previewTimeout);
      previewTimeout = setTimeout(() => {
        showCartPreview();
      }, 300);
    });

    const previewContainer = document.getElementById('cart-preview-container');
    if (previewContainer) {
      previewContainer.addEventListener('mouseenter', function() {
        clearTimeout(previewTimeout);
      });

      previewContainer.addEventListener('mouseleave', function() {
        previewTimeout = setTimeout(() => {
          hideCartPreview();
        }, 200);
      });
    }

    cartIcon.addEventListener('mouseleave', function() {
      previewTimeout = setTimeout(() => {
        hideCartPreview();
      }, 200);
    });
  }

  // Show cart preview
  function showCartPreview() {
    const preview = document.getElementById('cart-preview-container');
    if (!preview) return;

    preview.classList.add('preview-visible');
    updateCartPreview();
  }

  // Hide cart preview
  function hideCartPreview() {
    const preview = document.getElementById('cart-preview-container');
    if (preview) {
      preview.classList.remove('preview-visible');
    }
  }

  // Toggle cart preview
  function toggleCartPreview() {
    const preview = document.getElementById('cart-preview-container');
    if (!preview) return;

    if (preview.classList.contains('preview-visible')) {
      hideCartPreview();
    } else {
      showCartPreview();
    }
  }

  // Update cart preview content
  function updateCartPreview() {
    const preview = document.getElementById('cart-preview-container');
    if (!preview) return;

    const itemsContainer = preview.querySelector('.cart-preview-items');
    const totalEl = preview.querySelector('.cart-preview-total');
    const emptyEl = preview.querySelector('.cart-preview-empty');
    const checkoutBtn = preview.querySelector('.cart-preview-checkout');

    if (cartData.items.length === 0) {
      if (itemsContainer) itemsContainer.style.display = 'none';
      if (emptyEl) emptyEl.style.display = 'block';
      if (checkoutBtn) checkoutBtn.style.display = 'none';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    if (itemsContainer) {
      itemsContainer.style.display = 'block';
      itemsContainer.innerHTML = cartData.items.map(item => `
        <div class="cart-preview-item">
          <img src="${item.image_url || '/images/placeholder.png'}" alt="${item.name}" onerror="this.src='/images/placeholder.png'">
          <div class="cart-preview-item-info">
            <div class="cart-preview-item-name">${item.name}</div>
            <div class="cart-preview-item-price">${item.price_jd.toFixed(2)} JD × ${item.quantity}</div>
          </div>
        </div>
      `).join('');
    }

    if (totalEl) {
      totalEl.textContent = `${cartData.total.toFixed(2)} JD`;
    }

    if (checkoutBtn) checkoutBtn.style.display = 'block';
  }

  // Expose update function for external use
  window.updateCartSystem = function(count, items, total) {
    if (typeof count === 'number') {
      updateCartBadge(count);
    }
    
    if (items !== undefined || total !== undefined) {
      cartData = {
        items: items || cartData.items || [],
        total: total !== undefined ? total : cartData.total || 0,
        count: count !== undefined ? count : cartData.count || 0
      };
      updateCartPreview();
    } else if (typeof count === 'number') {
      // Only count provided, reload full data
      loadCartData();
    }
  };

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCartSystem);
  } else {
    initCartSystem();
  }
})();

