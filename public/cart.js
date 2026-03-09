// Cart Management JavaScript
(function () {
  'use strict';

  // Clean, Smooth Liquid Animation
  function animateAddToCart(sourceEl) {
    const cartFab = document.getElementById('flow-cart-trigger') || document.getElementById('cart-fab');
    if (!cartFab || !sourceEl) return;

    // Simple sleek pulse on button
    sourceEl.style.transform = 'scale(0.95)';
    setTimeout(() => sourceEl.style.transform = 'scale(1)', 150);

    // Subtle glow on cart icon, no flying elements (Cleaner)
    cartFab.style.transform = 'scale(1.2)';
    cartFab.style.filter = 'drop-shadow(0 0 15px var(--color-primary))';

    setTimeout(() => {
      cartFab.style.transform = '';
      cartFab.style.filter = '';
    }, 300);
  }

  // Add to cart function with animation
  window.addToCart = function (productId, buttonEl) {
    // Find button element if not provided - use global event or find by onclick
    if (!buttonEl) {
      // Try to find the button that triggered this
      const buttons = document.querySelectorAll(`button[onclick*="addToCart(${productId})"]`);
      if (buttons.length > 0) {
        buttonEl = buttons[0];
      } else if (typeof event !== 'undefined' && event && event.target) {
        buttonEl = event.target.closest('.btn-add-cart, button');
      }
    }

    // Store original button state
    let originalHTML = '';
    let originalClasses = '';
    let originalStyles = {};
    if (buttonEl) {
      originalHTML = buttonEl.innerHTML;
      originalClasses = buttonEl.className;

      // Store original inline styles
      originalStyles = {
        background: buttonEl.style.background || '',
        borderColor: buttonEl.style.borderColor || '',
        boxShadow: buttonEl.style.boxShadow || '',
        transform: buttonEl.style.transform || '',
        transition: buttonEl.style.transition || ''
      };

      // Update button to show success state with smooth transition
      const lang = document.documentElement.lang || 'ar';
      buttonEl.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
      buttonEl.innerHTML = lang === 'ar' ? 'تمت الإضافة ✅' : 'Added ✅';
      buttonEl.style.background = 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)';
      buttonEl.style.borderColor = '#22C55E';
      buttonEl.style.boxShadow = '0 0 25px rgba(34, 197, 94, 0.7), 0 0 50px rgba(34, 197, 94, 0.4)';
      buttonEl.style.transform = 'scale(1.05)';
      buttonEl.disabled = true;

      // Add checkmark animation
      setTimeout(() => {
        buttonEl.style.transform = 'scale(1)';
      }, 200);
    }

    fetch('/cart/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productId: productId })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Update flow cart system
          if (window.updateFlowCart) {
            window.updateFlowCart(data.cartCount);
          } else {
            updateCartBadge(data.cartCount);
          }

          // Trigger fly-to-cart animation
          if (buttonEl) {
            animateAddToCart(buttonEl);
          }

          // Show toast notification
          if (typeof showToast === 'function') {
            const message = data.message || (document.documentElement.lang === 'ar' ? 'تمت الإضافة للسلة بنجاح' : 'Added to cart successfully');
            showToast(message, 'success');
          } else {
            showCartMessage(data.message || 'تمت الإضافة للسلة', 'success');
          }

          // Restore button after 1200ms with smooth fade
          if (buttonEl) {
            setTimeout(() => {
              buttonEl.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
              buttonEl.style.transform = 'scale(0.95)';
              buttonEl.style.opacity = '0.8';

              setTimeout(() => {
                buttonEl.innerHTML = originalHTML;
                buttonEl.className = originalClasses;
                buttonEl.style.background = originalStyles.background;
                buttonEl.style.borderColor = originalStyles.borderColor;
                buttonEl.style.boxShadow = originalStyles.boxShadow;
                buttonEl.style.transform = originalStyles.transform;
                buttonEl.style.transition = originalStyles.transition;
                buttonEl.style.opacity = '1';
                buttonEl.disabled = false;
              }, 300);
            }, 1200);
          }
        } else {
          // Restore button on error
          if (buttonEl) {
            buttonEl.innerHTML = originalHTML;
            buttonEl.className = originalClasses;
            buttonEl.style.background = originalStyles.background;
            buttonEl.style.borderColor = originalStyles.borderColor;
            buttonEl.style.boxShadow = originalStyles.boxShadow;
            buttonEl.style.transform = originalStyles.transform;
            buttonEl.style.transition = originalStyles.transition;
            buttonEl.style.opacity = '1';
            buttonEl.disabled = false;
          }

          if (typeof showToast === 'function') {
            showToast(data.message || (document.documentElement.lang === 'ar' ? 'حدث خطأ' : 'An error occurred'), 'error');
          } else {
            showCartMessage(data.message || 'حدث خطأ', 'error');
          }
        }
      })
      .catch(err => {
        console.error('Cart error:', err);

        // Restore button on error
        if (buttonEl) {
          buttonEl.innerHTML = originalHTML;
          buttonEl.className = originalClasses;
          buttonEl.style.background = originalStyles.background;
          buttonEl.style.borderColor = originalStyles.borderColor;
          buttonEl.style.boxShadow = originalStyles.boxShadow;
          buttonEl.style.transform = originalStyles.transform;
          buttonEl.style.transition = originalStyles.transition;
          buttonEl.style.opacity = '1';
          buttonEl.disabled = false;
        }

        if (typeof showToast === 'function') {
          showToast(document.documentElement.lang === 'ar' ? 'حدث خطأ في الاتصال' : 'Connection error', 'error');
        } else {
          showCartMessage('حدث خطأ في الاتصال', 'error');
        }
      });
  };

  // Get current quantity from DOM
  window.getCurrentQty = function (productId) {
    const qtyEl = document.getElementById(`qty-display-${productId}`);
    if (qtyEl) {
      return parseInt(qtyEl.textContent) || 1;
    }
    return 1;
  };

  // Update cart quantity
  window.updateCartQty = function (productId, newQty) {
    // Ensure newQty is a valid number
    newQty = parseInt(newQty) || 1;
    // Allow 0 to remove item, otherwise ensure at least 1
    if (newQty < 0) newQty = 0;

    fetch('/cart/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productId: productId, quantity: newQty })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Update flow cart system
          if (window.updateFlowCart) {
            window.updateFlowCart(data.cartCount);
          } else {
            updateCartBadge(data.cartCount);
          }
          // Update UI
          const qtyEl = document.getElementById(`qty-display-${productId}`);
          const qtyTextEl = document.getElementById(`qty-${productId}`);
          const subtotalEl = document.getElementById(`subtotal-${productId}`);
          const totalEl = document.getElementById('cart-total-amount');

          if (newQty <= 0) {
            // Item removed, reload page
            window.location.reload();
          } else {
            // Update quantity display
            if (qtyEl) qtyEl.textContent = newQty;
            if (qtyTextEl) qtyTextEl.textContent = newQty;

            // Update subtotal (need to get price from cart item)
            const cartItem = document.querySelector(`[data-product-id="${productId}"]`);
            if (cartItem && subtotalEl) {
              const price = parseFloat(cartItem.dataset.price || 0);
              subtotalEl.textContent = (price * newQty).toFixed(2) + ' JD';
            }

            // Update total
            if (totalEl && data.subtotal) {
              totalEl.textContent = data.subtotal + ' JD';
            }

            // Show toast
            if (typeof showToast === 'function') {
              showToast(data.message || 'تم تحديث الكمية', 'success');
            }
          }
        } else {
          // Show error toast
          if (typeof showToast === 'function') {
            showToast(data.message || 'حدث خطأ', 'error');
          } else {
            showCartMessage(data.message || 'حدث خطأ', 'error');
          }
        }
      })
      .catch(err => {
        console.error('Cart error:', err);
        if (typeof showToast === 'function') {
          showToast('حدث خطأ في الاتصال', 'error');
        } else {
          showCartMessage('حدث خطأ في الاتصال', 'error');
        }
      });
  };

  // Remove from cart
  window.removeFromCart = function (productId) {
    fetch('/cart/remove', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productId: productId })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Update flow cart system
          if (window.updateFlowCart) {
            window.updateFlowCart(data.cartCount);
          } else {
            updateCartBadge(data.cartCount);
          }
          // Reload page to update cart display
          window.location.reload();
        } else {
          showCartMessage(data.message || 'حدث خطأ', 'error');
        }
      })
      .catch(err => {
        console.error('Cart error:', err);
        showCartMessage('حدث خطأ في الاتصال', 'error');
      });
  };

  // Update cart badge & dropdown
  function updateCartBadge(count) {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.textContent = count > 99 ? '99+' : count;
      badge.style.display = count > 0 ? 'flex' : 'none';
      if (count > 0) {
        badge.classList.add('badge-pulse');
        setTimeout(() => badge.classList.remove('badge-pulse'), 600);
      }
    }
    // Automatically refresh dropdown content if badge updates
    refreshQuickBag();
  }

  // Refresh Navbar Dropdown Content
  async function refreshQuickBag() {
    const content = document.getElementById('quick-bag-content');
    const footer = document.getElementById('quick-bag-footer');
    const totalEl = document.getElementById('quick-bag-total');
    if (!content) return;

    try {
      const res = await fetch('/cart/data');
      const data = await res.json();

      if (data && data.success && data.items.length > 0) {
        content.innerHTML = data.items.map(item => `
          <div class="quick-bag-item" style="display: flex; gap: 10px; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px;">
            <img src="${item.image_url || '/images/placeholder.png'}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;">
            <div style="flex: 1; min-width: 0;">
              <p style="font-size: 0.85rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 2px; color: white;">${item.name}</p>
              <p style="font-size: 0.75rem; color: #06b6d4;">${item.quantity} x ${item.price_jd.toFixed(2)} JD</p>
            </div>
          </div>
        `).join('');
        if (footer) footer.style.display = 'block';
        if (totalEl) totalEl.textContent = data.total.toFixed(2) + ' JD';
      } else {
        content.innerHTML = `
          <div class="bag-empty-msg">
            <i class="fas fa-shopping-basket"></i>
            <p>${document.documentElement.lang === 'en' ? 'Empty' : 'فارغة'}</p>
          </div>
        `;
        if (footer) footer.style.display = 'none';
      }
    } catch (e) {
      console.warn('Quick Bag update failed');
    }
  }

  // Handle external update triggers
  window.updateFlowCart = function (count) {
    updateCartBadge(count);
  };

  // Load cart count on page load
  document.addEventListener('DOMContentLoaded', function () {
    fetch('/cart/count')
      .then(res => res.json())
      .then(data => {
        if (data && data.success) {
          updateCartBadge(data.count || 0);
        }
      })
      .catch(err => {
        updateCartBadge(0);
      });
  });
})();

