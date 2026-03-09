// Animated Products Page JavaScript
(function() {
  'use strict';

  // Initialize animations when DOM is ready
  document.addEventListener('DOMContentLoaded', function() {
    initializeProductCardAnimations();
    initializeFilterAnimations();
    initializeButtonEffects();
    initializeScrollAnimations();
    initializeBadgeAnimations();
  });

  // Staggered product card animations
  function initializeProductCardAnimations() {
    const cards = document.querySelectorAll('.product-card-modern');
    
    if (!cards.length) return;
    
    // Use Intersection Observer for scroll-triggered animations
    const observerOptions = {
      threshold: 0.05,
      rootMargin: '0px 0px -30px 0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          card.classList.add('animate-card');
          cardObserver.unobserve(card);
        }
      });
    }, observerOptions);

    cards.forEach((card) => {
      cardObserver.observe(card);
    });
  }

  // Filter animations and interactions
  function initializeFilterAnimations() {
    const filterInputs = document.querySelectorAll('.search-input, .animated-select');
    
    filterInputs.forEach(input => {
      // Add focus animation
      input.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
        this.parentElement?.classList.add('input-focused');
      });

      input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
        this.parentElement?.classList.remove('input-focused');
      });

      // Add input typing animation
      if (input.type === 'text') {
        input.addEventListener('input', function() {
          if (this.value.length > 0) {
            this.style.borderColor = 'rgba(43, 202, 255, 0.6)';
          } else {
            this.style.borderColor = 'rgba(43, 202, 255, 0.3)';
          }
        });
      }
    });

    // Filter button ripple effect
    const filterBtn = document.querySelector('.animated-filter-btn');
    if (filterBtn) {
      filterBtn.addEventListener('click', function(e) {
        createRippleEffect(e, this);
      });
    }
  }

  // Button effects (ripple, hover animations)
  function initializeButtonEffects() {
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-add-cart-modern');
    
    addToCartButtons.forEach(button => {
      // Only add visual effects, don't interfere with addToCart function
      button.addEventListener('click', function(e) {
        if (!this.classList.contains('disabled')) {
          // Just add ripple effect - don't change text or interfere
          createRippleEffect(e, this);
          // Let the onclick handler (addToCart) handle everything else
        }
      }, { passive: true }); // Passive listener won't block onclick

      // Hover effect with glow
      button.addEventListener('mouseenter', function() {
        if (!this.classList.contains('disabled')) {
          this.style.boxShadow = '0 8px 30px rgba(43, 202, 255, 0.6)';
        }
      });

      button.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 4px 15px rgba(43, 202, 255, 0.3)';
      });
    });

    // Clear button animation
    const clearBtn = document.querySelector('.animated-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function(e) {
        e.preventDefault();
        createRippleEffect(e, this, 'rgba(239, 68, 68, 0.5)');
        
        // Smooth scroll to top
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        
        // Reset form after a brief delay
        setTimeout(() => {
          window.location.href = '/products';
        }, 300);
      });
    }

    // Request game button
    const requestBtn = document.querySelector('.btn-request-game');
    if (requestBtn) {
      requestBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
      });

      requestBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    }
  }

  // Create ripple effect on button click - NO WHITE!
  function createRippleEffect(event, element, color = 'rgba(43, 202, 255, 0.4)') {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.background = color;
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // Scroll-triggered animations
  function initializeScrollAnimations() {
    let lastScrollTop = 0;
    const header = document.querySelector('.products-header');
    const filters = document.querySelector('.animated-filters');

    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      // Parallax effect for background circles
      const circles = document.querySelectorAll('.bg-circle');
      circles.forEach((circle, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrollTop * speed);
        circle.style.transform = `translateY(${yPos}px)`;
      });

      // Fade header on scroll down
      if (scrollTop > lastScrollTop && scrollTop > 100) {
        if (header) header.style.opacity = '0.7';
        if (filters) filters.style.opacity = '0.9';
      } else {
        if (header) header.style.opacity = '1';
        if (filters) filters.style.opacity = '1';
      }

      lastScrollTop = scrollTop;
    }, { passive: true });
  }

  // Badge animations
  function initializeBadgeAnimations() {
    const badges = document.querySelectorAll('.floating-badge');
    
    badges.forEach((badge, index) => {
      // Stagger badge animations
      badge.style.animationDelay = `${index * 0.2}s`;
      
      // Add hover effect
      badge.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
        this.style.transition = 'transform 0.3s ease';
      });

      badge.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
      });
    });
  }

  // Image lazy loading enhancement
  function initializeImageAnimations() {
    const images = document.querySelectorAll('.product-image-modern img');
    
    images.forEach(img => {
      img.addEventListener('load', function() {
        this.style.opacity = '0';
        this.style.transition = 'opacity 0.5s ease';
        
        requestAnimationFrame(() => {
          this.style.opacity = '1';
        });
      });

      // Add error handling with animation
      img.addEventListener('error', function() {
        this.style.transition = 'opacity 0.3s ease';
        this.style.opacity = '0.5';
      });
    });
  }

  // Price animation on hover
  function initializePriceAnimations() {
    const priceContainers = document.querySelectorAll('.product-price-container-modern');
    
    priceContainers.forEach(container => {
      const card = container.closest('.product-card-modern');
      
      if (card) {
        card.addEventListener('mouseenter', function() {
          container.style.transform = 'scale(1.05)';
          container.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
          container.style.transform = 'scale(1)';
        });
      }
    });
  }

  // Call price animations
  initializePriceAnimations();
  initializeImageAnimations();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Add CSS for ripple animation if not already present
  if (!document.getElementById('animated-products-ripple-style')) {
    const style = document.createElement('style');
    style.id = 'animated-products-ripple-style';
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Console log for debugging (can be removed in production)
  console.log('Animated Products Page initialized');
})();

