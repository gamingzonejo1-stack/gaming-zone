
    // Scroll effect
    const navbar = document.getElementById('hzNavbar');
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (navbar && progressBar) {
      window.addEventListener('scroll', function () {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
        const scrollPct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.setProperty('--scroll-progress', Math.min(scrollPct, 100) + '%');
      });
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
      const menu = document.getElementById('hzMobileMenu');
      const overlay = document.getElementById('hzOverlay');
      const hamburger = document.getElementById('hzHamburger');
      if (!menu) return;
      const isOpen = menu.classList.contains('open');
      menu.classList.toggle('open');
      if (overlay) overlay.classList.toggle('open');
      if (hamburger) hamburger.classList.toggle('open');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    }
  
