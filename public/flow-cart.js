// ============================================
// FLOWING CART SYSTEM
// Beautiful animated cart with slide-in drawer
// ============================================

// ============================================
// FLOWING CART SYSTEM
// Beautiful animated cart with slide-in drawer
// Optimized for performance (No setInterval layout trashing)
// ============================================

(function () {
  'use strict';

  let cartData = {
    items: [],
    total: 0,
    count: 0
  };

  let isDrawerOpen = false;

  // Initialize flow cart system
  function initFlowCart() {
    const cartButton = document.getElementById('flow-cart-trigger');
    const cartClose = document.getElementById('flow-cart-close');
    const cartOverlay = document.getElementById('flow-cart-overlay');
    const cartDrawer = document.getElementById('flow-cart-drawer');

    if (!cartButton || !cartDrawer) {
      console.warn('Flow Cart: Triggers not found');
      return;
    }

    // Load initial cart data
    loadCartData();

    // Event Listeners
    cartButton.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });

    if (cartClose) {
      cartClose.addEventListener('click', (e) => {
        e.preventDefault();
        closeCartDrawer();
      });
    }

    if (cartOverlay) {
      cartOverlay.addEventListener('click', closeCartDrawer);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        closeCartDrawer();
      }
    });

    // Refresh cart on visibility change (tab focus) instead of interval
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        loadCartData();
      }
    });
  }

  // Load cart data from server
  function loadCartData() {
    fetch('/cart/data')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        const contentType = res.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) return null;
        return res.json();
      })
      .then(data => {
        if (data && data.success) {
          cartData = {
            items: data.items || [],
            total: data.total || 0,
            count: data.count || 0
          };
          updateCartUI();
        }
      })
      .catch(err => {
        // console.warn('Cart load warning:', err.message);
      });
  }

  // Update cart badge
  function updateCartBadge() {
    const badge = document.getElementById('flow-cart-badge');
    const countEl = document.getElementById('flow-cart-count');
    const cartButton = document.getElementById('flow-cart-trigger');

    if (badge) {
      if (cartData.count > 0) {
        badge.textContent = cartData.count > 99 ? '99+' : cartData.count;
        badge.style.display = 'flex';
        // Only animate if count changed (logic simplified for performance)
        badge.classList.remove('flow-cart-badge-update');
        void badge.offsetWidth; // Trigger reflow once
        badge.classList.add('flow-cart-badge-update');
      } else {
        badge.style.display = 'none';
      }
    }

    if (countEl) {
      countEl.textContent = `(${cartData.count})`;
    }

    if (cartButton && cartData.count > 0) {
      cartButton.classList.remove('flow-cart-bounce');
      void cartButton.offsetWidth;
      cartButton.classList.add('flow-cart-bounce');
    }
  }

  // Update entire cart UI
  function updateCartUI() {
    updateCartBadge();
    if (isDrawerOpen) {
      renderCartItems();
      updateCartSummary();
    }
  }

  // Render cart items
  function renderCartItems() {
    const itemsContainer = document.getElementById('flow-cart-items');
    const emptyState = document.getElementById('flow-cart-empty');
    const footer = document.getElementById('flow-cart-footer');

    if (!itemsContainer) return;

    if (cartData.items.length === 0) {
      if (emptyState) emptyState.style.display = 'flex';
      itemsContainer.innerHTML = '';
      if (footer) footer.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (footer) footer.style.display = 'block';

    itemsContainer.innerHTML = cartData.items.map((item, index) => {
      const itemTotal = (item.price_jd || 0) * (item.quantity || 1);
      return `
        <div class="flow-cart-item glass-card" data-product-id="${item.id}" style="animation-delay: ${index * 0.05}s;">
          <div class="flow-cart-item-header">
            <div class="item-thumb">
                <img src="${item.image_url || '/images/placeholder.png'}" 
                    alt="${item.name}" 
                    loading="lazy"
                    onerror="this.src='/images/placeholder.png'">
            </div>
            <div class="item-details">
                <h3 class="flow-cart-item-name">${item.name}</h3>
                <div class="item-meta">
                    <span class="status-badge queue">${item.type || 'Digital'}</span>
                    <span>${item.platform || ''}</span>
                </div>
            </div>
          </div>
          
          <div class="flow-cart-item-controls">
             <div class="qty-control">
                <button onclick="updateCartQuantity(${item.id}, ${(item.quantity || 1) - 1})" class="qty-btn" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${item.quantity || 1}</span>
                <button onclick="updateCartQuantity(${item.id}, ${(item.quantity || 1) + 1})" class="qty-btn" aria-label="Increase quantity">+</button>
             </div>
             
             <div class="price-actions">
                <span class="item-price">${itemTotal.toFixed(2)} JD</span>
                <button onclick="removeCartItem(${item.id})" class="remove-btn" aria-label="Remove item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
             </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Update cart summary
  function updateCartSummary() {
    const subtotalEl = document.getElementById('flow-cart-subtotal-amount');
    const totalEl = document.getElementById('flow-cart-total-amount');

    if (subtotalEl) subtotalEl.textContent = cartData.total.toFixed(2) + ' JD';
    if (totalEl) totalEl.textContent = cartData.total.toFixed(2) + ' JD';
  }

  // Open cart drawer
  function openCartDrawer() {
    const drawer = document.getElementById('flow-cart-drawer');
    const overlay = document.getElementById('flow-cart-overlay');

    if (!drawer) return;

    loadCartData(); // Fetch latest data
    drawer.classList.add('active');
    if (overlay) overlay.classList.add('active');
    isDrawerOpen = true;
    document.body.style.overflow = 'hidden';

    // Render immediately with current data while fetching
    renderCartItems();
    updateCartSummary();
  }

  // Close cart drawer
  function closeCartDrawer() {
    const drawer = document.getElementById('flow-cart-drawer');
    const overlay = document.getElementById('flow-cart-overlay');

    if (!drawer) return;

    drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    isDrawerOpen = false;
    document.body.style.overflow = '';
  }

  // Global Cart Functions
  window.updateCartQuantity = function (productId, newQuantity) {
    if (newQuantity < 1) {
      removeCartItem(productId);
      return;
    }

    fetch('/cart/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: productId, quantity: newQuantity })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) loadCartData();
      })
      .catch(console.error);
  };

  window.removeCartItem = function (productId) {
    const itemEl = document.querySelector(`.flow-cart-item[data-product-id="${productId}"]`);
    if (itemEl) itemEl.style.opacity = '0.5'; // Visual feedback

    fetch('/cart/remove', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: productId })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          loadCartData();
        } else {
          if (itemEl) itemEl.style.opacity = '1';
        }
      })
      .catch(console.error);
  };

  window.updateFlowCart = function (count, items, total) {
    // External update trigger
    if (count !== undefined) cartData.count = count;
    if (items !== undefined) cartData.items = items;
    if (total !== undefined) cartData.total = total;

    if (count === undefined && items === undefined) {
      loadCartData();
    } else {
      updateCartUI();
    }
  };

  // Init logic
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFlowCart);
  } else {
    initFlowCart();
  }

})();

