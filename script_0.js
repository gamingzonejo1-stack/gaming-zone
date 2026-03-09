
              // Slideshow Script
              let currentSlide = 0;
              const slides = document.querySelectorAll('.slide');
              const dots = document.querySelectorAll('.dot');

              function showSlide(n) {
                if (!slides.length) return;

                slides[currentSlide].classList.remove('active');
                if (dots.length) dots[currentSlide].classList.remove('active');

                currentSlide = (n + slides.length) % slides.length;

                slides[currentSlide].classList.add('active');
                if (dots.length) dots[currentSlide].classList.add('active');
              }

              function changeSlide(n) {
                showSlide(currentSlide + n);
              }

              function goToSlide(n) {
                showSlide(n);
              }

              // Auto advance
              setInterval(() => {
                changeSlide(1);
              }, 5000);

              // Stats Counters (Neural Flux-Web)
              const observerOptions = { threshold: 0.5 };
              const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    animateCounter(document.getElementById('stat-orders'), 0, 5000, 2500, '+');
                    statsObserver.unobserve(entry.target);
                  }
                });
              }, observerOptions);

              const statsSection = document.querySelector('.hero-stats-premium');
              if (statsSection) statsObserver.observe(statsSection);

              function animateCounter(el, start, end, duration, suffix = '') {
                if (!el) return;
                let startTime = null;
                const step = (timestamp) => {
                  if (!startTime) startTime = timestamp;
                  const progress = Math.min((timestamp - startTime) / duration, 1);
                  const easeOut = 1 - Math.pow(1 - progress, 3);
                  el.innerText = Math.floor(easeOut * (end - start) + start) + suffix;
                  if (progress < 1) window.requestAnimationFrame(step);
                };
                window.requestAnimationFrame(step);
              }

              // Prism Apex: Subtle Proximity Interaction
              const tiles = document.querySelectorAll('.prism-tile');

              document.addEventListener('mousemove', (e) => {
                tiles.forEach(tile => {
                  const rect = tile.getBoundingClientRect();
                  const mX = rect.left + rect.width / 2;
                  const mY = rect.top + rect.height / 2;

                  const distX = e.clientX - mX;
                  const distY = e.clientY - mY;
                  const distance = Math.sqrt(distX ** 2 + distY ** 2);

                  if (distance < 500) {
                    const moveX = (distX / 500) * 10;
                    const moveY = (distY / 500) * 5;
                    tile.style.transform = `translateX(${-moveX}px) translateY(${-moveY}px)`;
                  } else {
                    tile.style.transform = '';
                  }
                });
              });

              const statsContainer = document.querySelector('.hero-stats-premium');
              if (statsContainer) {
                statsContainer.addEventListener('mouseleave', () => {
                  tiles.forEach(t => t.style.transform = '');
                });
              }

              // Global Mouse Glow Overlay
              const mouseGlow = document.getElementById('mouseGlow');
              document.addEventListener('mousemove', (e) => {
                if (mouseGlow) {
                  const x = e.clientX;
                  const y = e.clientY;
                  mouseGlow.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(6, 182, 212, 0.08), transparent 40%)`;
                }
              });

              // Live Activity Feed Simulation
              const activities = [
                { user: 'Omar***', product: 'PS Plus Deluxe', time: '2m ago' },
                { user: 'Zaid***', product: 'Game Pass Ult', time: '5m ago' },
                { user: 'Sara***', product: 'Steam $50', time: '8m ago' },
                { user: 'Abd***', product: 'Netflix Premium', time: '12m ago' },
                { user: 'Hant***', product: 'FC 24 Points', time: '15m ago' },
                { user: 'Mous***', product: 'Spotify 1 Year', time: '20m ago' }
              ];

              let currentActivity = 0;
              const feedContainer = document.getElementById('activityFeed');

              function updateFeed() {
                if (!feedContainer) return;
                const item = activities[currentActivity];
                const isEn = 'false' === 'true';

                const text = isEn
                  ? `<span><span class="user-name">${item.user}</span> received <span class="product-name">${item.product}</span></span>`
                  : `<span>استلم <span class="user-name">${item.user}</span> منتج <span class="product-name">${item.product}</span></span>`;

                const html = `
                  <div class="feed-item">
                    <i class="fas fa-check-circle" style="color: #10b981;"></i>
                    ${text}
                    <span class="time-ago">${item.time}</span>
                  </div>
                `;
                feedContainer.innerHTML = html;
                currentActivity = (currentActivity + 1) % activities.length;
              }

              if (feedContainer) {
                setTimeout(updateFeed, 1000);
                setInterval(updateFeed, 4000);
              }
            
