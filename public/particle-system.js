/**
 * THE ULTIMATE PARTICLE SWARM ENGINE
 * 
 * Generates the "GZ" logo from thousands of interactive particles.
 * Features:
 * - Text sampling to finding particle targets
 * - Mouse repulsion physics
 * - Magnetic attraction (return to home)
 * - Dynamic color perception
 */

const canvas = document.getElementById('particle-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 100 };

    // Handle Resize
    function resize() {
        // Set canvas to resolution independent size for sharpness
        const dpi = window.devicePixelRatio || 1;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * dpi;
        canvas.height = rect.height * dpi;
        ctx.scale(dpi, dpi);
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;

        init();
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor(x, y) {
            this.x = Math.random() * canvas.width; // Start random
            this.y = Math.random() * canvas.height;
            this.targetX = x;
            this.targetY = y;
            this.vx = 0;
            this.vy = 0;
            this.size = Math.random() * 2 + 1; // 1-3px
            this.friction = 0.92; // Damping
            this.ease = 0.05; // Return speed

            // Color based on position (Cyan to Purple gradient)
            const gradientRatio = x / (canvas.width / 2); // Approximate
            if (Math.random() > 0.5) {
                this.color = '#06b6d4'; // Cyan
            } else {
                this.color = '#8b5cf6'; // Purple
            }
            if (Math.random() > 0.9) this.color = '#ffffff'; // Sparkles
        }

        update() {
            // physics vectors
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;

            // Mouse Interaction (Repulsion)
            const maxDistance = mouse.radius;
            const force = (maxDistance - distance) / maxDistance;
            const directionX = forceDirectionX * force * 5; // Strength
            const directionY = forceDirectionY * force * 5;

            if (distance < maxDistance && mouse.x !== null) {
                this.vx -= directionX;
                this.vy -= directionY;
            } else {
                // Return to target (Spring physics)
                if (this.x !== this.targetX) {
                    const dx = this.x - this.targetX;
                    this.vx -= dx * this.ease;
                }
                if (this.y !== this.targetY) {
                    const dy = this.y - this.targetY;
                    this.vy -= dy * this.ease;
                }
            }

            this.vx *= this.friction;
            this.vy *= this.friction;
            this.x += this.vx;
            this.y += this.vy;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particles = [];
        const rect = canvas.parentElement.getBoundingClientRect();

        // 1. Draw Text to Virtual Canvas to sample points
        // We use a separate canvas or just clear this one momentarily
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Font Settings for "GZ"
        // We need a bold, geometric font.
        // Since we scaled context, we use logical pixels
        const fontSize = Math.min(rect.width * 0.4, 300);
        ctx.font = `900 ${fontSize}px "Orbitron", "Arial Black", sans-serif`;
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Draw GZ
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        ctx.fillText('GZ', centerX, centerY);

        // 2. Scan pixel data
        // Note: getImageData uses physical pixels if backing store is hi-dpi
        // We need to be careful with coordinate mapping.
        // Easier hack: Use the scaled coordinates directly if we handle the scaling manually or just sample carefully.
        // Actually, getImageData returns device pixels.

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height); // Capture the whole hi-dpi canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear particles

        const step = 6; // Density (skip every N pixels) - adjust for performance

        for (let y = 0; y < canvas.height; y += step) {
            for (let x = 0; x < canvas.width; x += step) {
                const index = (y * 4 * canvas.width) + (x * 4);
                const alpha = imageData.data[index + 3];

                if (alpha > 128) {
                    // This pixel is part of the text
                    // Convert back to logical coords for the particle system if needed, 
                    // BUT since we are drawing on the same scaled context, we can treat these as logical if we handle draw() correctly.
                    // Wait, getImageData is raw pixels. ctx.arc uses logical pixels if scaled.
                    // Since we scaled ctx, we should divide by devicePixelRatio to get logical targetX/Y for the Particle class
                    // which then gets drawn by the scaled ctx.

                    const dpi = window.devicePixelRatio || 1;
                    const posX = x / dpi;
                    const posY = y / dpi;

                    particles.push(new Particle(posX, posY));
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear but keep transform? 
        // Need to clear the full buffer space
        // ctx.clearRect uses logical coords.
        const rect = canvas.parentElement.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width * 2, rect.height * 2); // Overshoot to be safe

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Add connecting lines for "Plexus" effect if density allows?
        // Maybe too heavy for 5000 particles. Let's stick to dots first.

        requestAnimationFrame(animate);
    }

    // Start
    setTimeout(() => {
        resize(); // Init
        animate();
    }, 100); // Small delay to ensure DOM layout
}
