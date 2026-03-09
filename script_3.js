
    (function () {
      try {
        const flashData = null;
        if (flashData && typeof showToast === 'function') {
          if (flashData.success) showToast(flashData.success, 'success');
          if (flashData.error) showToast(flashData.error, 'error');
          if (flashData.info) showToast(flashData.info, 'info');
        }
      } catch (e) {
        console.error('Flash notification error:', e);
      }
    })();
  
