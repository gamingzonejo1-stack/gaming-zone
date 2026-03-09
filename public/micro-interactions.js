/* ============================================
   MICRO-INTERACTIONS SYSTEM
   Ripple Effects & Scroll Progress (No Mouse Tracking)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // 1. RIPPLE EFFECT ON CLICK
    document.addEventListener('click', (e) => {
        if (e.target.closest('.btn-crystal') || e.target.closest('.product-card') || e.target.closest('.btn-fire') || e.target.closest('.btn-outline-glow')) {
            createRipple(e);
        }
    });

    function createRipple(e) {
        const ripple = document.createElement('div');
        ripple.classList.add('ripple-effect');

        // Position
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;

        document.body.appendChild(ripple);

        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 800);
    }

    // 2. SCROLL PROGRESS BAR (Throttled with rAF for 60FPS)
    let scrollTicking = false;
    const progressBar = document.querySelector('.scroll-progress-bar');
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(() => {
                if (progressBar) {
                    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                    const progress = (scrollTop / scrollHeight) * 100;
                    progressBar.style.width = progress + '%';
                }
                scrollTicking = false;
            });
        }
    }, { passive: true });

});
