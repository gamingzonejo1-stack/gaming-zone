// ============================================
// CLEAN ANIMATIONS SYSTEM
// Professional, Bug-Free Interactions
// ============================================

(function () {
  'use strict';

  // Initialize when DOM is ready
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initHoverEffects();
    initFormFocus();
    initSmoothScroll();
  });

  // ============================================
  // SCROLL REVEAL - Simple and Clean
  // ============================================
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.animate-slide-up, .nexus-slide-up, .scroll-reveal, .reveal-on-scroll, .scale-in, .stagger-container');

    if (!revealElements.length) return;

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';

          // Clear inline styles after animation to allow CSS hover effects to work
          setTimeout(() => {
            entry.target.style.transform = '';
            entry.target.style.transition = '';
            entry.target.style.opacity = '';
          }, 600); // Slightly longer than transition (0.5s)

          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => {
      if (!el.classList.contains('revealed')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      }
      observer.observe(el);
    });
  }

  // ============================================
  // HOVER EFFECTS - Subtle, Not Intrusive
  // ============================================
  function initHoverEffects() {
    // Product card hover
    const cards = document.querySelectorAll('.product-card, .stat-card, .premium-glass');

    cards.forEach(card => {
      card.addEventListener('mouseenter', function () {
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
      });
    });

    // Button ripple effect (subtle)
    const buttons = document.querySelectorAll('.btn-premium, .btn-add-cart');

    buttons.forEach(button => {
      button.addEventListener('click', function (e) {
        // Create subtle ripple
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.2);
                    transform: scale(0);
                    pointer-events: none;
                `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        // Animate
        ripple.animate([
          { transform: 'scale(0)', opacity: 1 },
          { transform: 'scale(3)', opacity: 0 }
        ], {
          duration: 500,
          easing: 'ease-out'
        }).onfinish = () => ripple.remove();
      });
    });
  }

  // ============================================
  // FORM FOCUS - Clean Feedback
  // ============================================
  function initFormFocus() {
    const inputs = document.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      input.addEventListener('focus', function () {
        this.style.borderColor = 'var(--color-primary)';
        this.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.15)';
      });

      input.addEventListener('blur', function () {
        this.style.borderColor = '';
        this.style.boxShadow = '';
      });
    });
  }

  // ============================================
  // SMOOTH SCROLL
  // ============================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  window.animateOnScroll = function (element, animationClass = 'animate-slide-up') {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(animationClass);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    if (element) {
      observer.observe(element);
    }
  };

  window.staggerAnimation = function (elements, animationClass = 'animate-slide-up', delay = 0.1) {
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add(animationClass);
      }, index * delay * 1000);
    });
  };

  window.animateCounter = function (element, target, duration = 2000) {
    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  };

})();
