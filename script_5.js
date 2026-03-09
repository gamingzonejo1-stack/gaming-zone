
    function togglePass(id) {
      const p = document.getElementById(id);
      if (!p) return;
      const icon = event.currentTarget;
      if (p.type === 'password') {
        p.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
        icon.style.color = 'var(--accent-cyan)';
        icon.style.opacity = '1';
      } else {
        p.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
        icon.style.color = '#fff';
        icon.style.opacity = '0.5';
      }
    }
  
