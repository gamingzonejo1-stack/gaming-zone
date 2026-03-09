// Password toggle - event delegation (ALWAYS works)
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.toggle-password');
  if (!btn) return;

  const wrap = btn.closest('.password-field');
  if (!wrap) return;

  const input = wrap.querySelector('input[type="password"], input[type="text"]');
  if (!input) return;

  // Prevent default to avoid any form submission
  e.preventDefault();
  e.stopPropagation();

  input.type = (input.type === 'password') ? 'text' : 'password';

  // Toggle a class on the button to swap inline SVGs and update aria-label
  const isShowing = input.type !== 'password';
  btn.classList.toggle('active', isShowing);
  btn.setAttribute('aria-label', isShowing ? (btn.getAttribute('data-hide-label') || 'Hide password') : (btn.getAttribute('data-show-label') || 'Show password'));

});

// Hamburger Menu Toggle (Mobile/Tablet Only)
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');
  const body = document.body;

  if (hamburger && navMenu) {
    // Only enable hamburger on mobile/tablet
    function isMobileOrTablet() {
      return window.innerWidth <= 1024;
    }

    function toggleMenu() {
      if (!isMobileOrTablet()) return;

      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        if (isMobileOrTablet()) {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
          body.style.overflow = '';
        }
      });
    });

    // Close menu when clicking outside (mobile/tablet only)
    document.addEventListener('click', function (event) {
      if (isMobileOrTablet() &&
        !hamburger.contains(event.target) &&
        !navMenu.contains(event.target) &&
        navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        body.style.overflow = '';
      }
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (!isMobileOrTablet() && navMenu.classList.contains('active')) {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
          body.style.overflow = '';
        }
      }, 250);
    });
  }
});

// Toast Notification System with FLIP animation
let toastStack = [];

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  // Limit stack to 5 toasts
  if (toastStack.length >= 5) {
    const oldestToast = toastStack.shift();
    if (oldestToast && oldestToast.parentNode) {
      oldestToast.classList.add('toast-exit');
      setTimeout(() => {
        if (oldestToast.parentNode) {
          oldestToast.remove();
        }
      }, 300);
    }
  }

  // FLIP: Measure existing toasts before insert
  const existingToasts = Array.from(container.children);
  const positionsBefore = existingToasts.map(toast => ({
    element: toast,
    top: toast.getBoundingClientRect().top
  }));

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  // Add to container (newest on top)
  container.insertBefore(toast, container.firstChild);
  toastStack.push(toast);

  // FLIP: Measure after insert and animate existing toasts down
  requestAnimationFrame(() => {
    const positionsAfter = Array.from(container.children).map(toast => ({
      element: toast,
      top: toast.getBoundingClientRect().top,
      height: toast.getBoundingClientRect().height
    }));

    // Apply inverted transform and animate existing toasts (not the new one)
    positionsAfter.forEach((after, index) => {
      if (after.element === toast) return; // Skip the new toast

      const before = positionsBefore.find(b => b.element === after.element);
      if (before) {
        const deltaY = before.top - after.top;
        if (Math.abs(deltaY) > 1) { // Only animate if there's actual movement
          // Set initial position (inverted)
          after.element.style.transform = `translateY(${-deltaY}px)`;
          after.element.style.transition = 'none';
          after.element.style.willChange = 'transform';

          // Force reflow
          after.element.offsetHeight;

          // Animate to final position
          requestAnimationFrame(() => {
            after.element.style.transform = '';
            after.element.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

            // Clear will-change after animation
            setTimeout(() => {
              after.element.style.willChange = '';
            }, 300);
          });
        }
      }
    });
  });

  // Trigger slide-in animation for new toast
  setTimeout(() => {
    toast.classList.add('toast-visible');
  }, 10);

  // Auto-remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('toast-visible');
    toast.classList.add('toast-exit');
    setTimeout(() => {
      const index = toastStack.indexOf(toast);
      if (index > -1) {
        toastStack.splice(index, 1);
      }
      if (toast.parentNode) {
        toast.remove();
      }
    }, 300);
  }, 3000);
}

// Make showToast available globally
window.showToast = showToast;

// Loading Overlay
document.addEventListener('DOMContentLoaded', function () {
  const loadingOverlay = document.getElementById('loadingOverlay');

  // Hide loading overlay after 800ms
  setTimeout(() => {
    if (loadingOverlay) {
      loadingOverlay.classList.add('hidden');
      // Remove from DOM after animation
      setTimeout(() => {
        loadingOverlay.remove();
      }, 500);
    }
  }, 800);
});

// Scroll Reveal Animation using IntersectionObserver
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      // Optional: Unobserve after revealing to improve performance
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with 'reveal' class (they start without it, we add it on scroll)
document.addEventListener('DOMContentLoaded', function () {
  // Find all elements that should reveal on scroll
  const revealElements = document.querySelectorAll('.feature-card, .product-card, .order-card, .ticket-card, .faq-item, .hot-deals-section .product-card, .best-sellers-section .product-card, .step-card, .delivery-item, .contact-icon, .section-title, .stagger-container, .reveal-on-scroll');

  revealElements.forEach(el => {
    // Remove revealed class initially if it exists
    el.classList.remove('revealed');
    observer.observe(el);
  });

  // Enhanced hover effects with glow
  document.querySelectorAll('.product-card, .feature-card, .step-card, .featured-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transition = 'all 0.3s ease';
    });
  });

  // Staggered animation for step cards
  const stepCards = document.querySelectorAll('.step-card');
  stepCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });

  // Ensure products grid starts from the beginning (left side)
  const productsGrid = document.querySelector('.products-section .products-grid');
  if (productsGrid) {
    // Reset scroll position to start
    productsGrid.scrollLeft = 0;
    // Also set direction to ensure LTR
    productsGrid.style.direction = 'ltr';
    productsGrid.style.justifyContent = 'flex-start';

    // Double check after a short delay to ensure it stays at start
    setTimeout(() => {
      productsGrid.scrollLeft = 0;
    }, 100);
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Form validation enhancement (skip ticket reply forms - they handle their own submission)
document.querySelectorAll('form:not(.ticket-reply-form)').forEach(form => {
  form.addEventListener('submit', function (e) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        field.style.borderColor = '#ff4444';

        // Reset border color after a moment
        setTimeout(() => {
          field.style.borderColor = '';
        }, 2000);
      }
    });

    if (!isValid) {
      e.preventDefault();
    }
  });
});

// Add hover effect to cards
document.querySelectorAll('.product-card, .feature-card, .order-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.3s ease';
  });
});

// Admin dashboard: Auto-submit status change (optional enhancement)
document.querySelectorAll('.status-select').forEach(select => {
  select.addEventListener('change', function () {
    // The change event is already handled by the inline onchange in admin-dashboard.ejs
    // This is just for additional styling feedback
    this.style.borderColor = 'var(--accent)';
    setTimeout(() => {
      this.style.borderColor = '';
    }, 1000);
  });
});

// Digit Wave Animation - Subtle wavy flow effect
function startDigitWave(element) {
  // Add subtle wavy flow animation (not popping)
  element.style.animation = 'trustCounterWave 4s ease-in-out infinite';
}

// Trust Counter Animation (0 → 1000+) - Smooth with requestAnimationFrame and wavy effect
function animateCounter(element, target, duration = 3000) {
  if (!element) return;

  const start = 0;
  const startTime = performance.now();
  let animationFrameId;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function update(currentTime) {
    if (!element) return;

    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);
    const current = Math.floor(start + (target - start) * eased);

    if (progress < 1) {
      // Show number with + during animation
      element.textContent = current + '+';
      // Add subtle wave effect during counting
      const waveOffset = Math.sin(progress * Math.PI * 4) * 2;
      element.style.transform = `translateY(${waveOffset}px)`;
      animationFrameId = requestAnimationFrame(update);
    } else {
      // Final value with +
      element.textContent = target + '+';
      element.style.transform = 'translateY(0)';
      // Start subtle wavy flow animation after counter completes
      if (element.id === 'trust-counter' || element.id === 'trust-counter-ar') {
        if (typeof startDigitWave === 'function') {
          startDigitWave(element);
        }
      }
      cancelAnimationFrame(animationFrameId);
    }
  }

  animationFrameId = requestAnimationFrame(update);
}

// IntersectionObserver for trust counter animation
document.addEventListener('DOMContentLoaded', function () {
  const trustCounterEn = document.getElementById('trust-counter');
  const trustCounterAr = document.getElementById('trust-counter-ar');
  const heroTitle = document.getElementById('hero-title');

  // Hero title fade/slide animation - trigger immediately
  if (heroTitle) {
    // Add animate class immediately to make it visible
    heroTitle.classList.add('animate');
  }

  // Function to start counter animation
  function startCounterAnimation(counter) {
    if (!counter) return;
    if (counter.dataset.animated === 'true') return;

    counter.dataset.animated = 'true';
    // Ensure counter starts at 0
    counter.textContent = '0';
    animateCounter(counter, 1000, 3000);
  }

  // Animate both counters if they exist
  const counters = [trustCounterEn, trustCounterAr].filter(Boolean);

  if (counters.length > 0) {
    // Start animation immediately for visible counters, or use observer for others
    counters.forEach(trustCounter => {
      if (trustCounter && !trustCounter.dataset.animated) {
        // Check if visible on page load
        const rect = trustCounter.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
          // Start immediately if visible
          setTimeout(() => startCounterAnimation(trustCounter), 200);
        } else {
          // Use IntersectionObserver if not visible
          const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting && entry.target === trustCounter) {
                startCounterAnimation(entry.target);
                counterObserver.unobserve(entry.target);
              }
            });
          }, { threshold: 0.1, rootMargin: '100px' });

          counterObserver.observe(trustCounter);
        }
      }
    });

    // Fallback: ALWAYS start all counters after 1 second regardless
    setTimeout(() => {
      counters.forEach(trustCounter => {
        if (trustCounter && !trustCounter.dataset.animated) {
          startCounterAnimation(trustCounter);
        }
      });
    }, 1000);
  }

  // Animate Hero Stats - Orders
  const statOrders = document.getElementById('stat-orders');
  if (statOrders) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Use existing animateCounter function
          if (typeof animateCounter === 'function') {
            animateCounter(statOrders, 5000, 2500);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statOrders);
  }

  // Live Activity (Feature-ready, can be enabled with real data)
  // Example: Enable with real recent orders
  // const liveActivity = document.getElementById('live-activity');
  // if (liveActivity && recentOrderData) {
  //   liveActivity.style.display = 'block';
  //   document.getElementById('live-activity-text').textContent = recentOrderData;
  // }
});
