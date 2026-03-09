// Checkout Page - Complete Rewrite
(function () {
  'use strict';

  const data = window.checkoutData || {};
  const order = (data.order && typeof data.order === 'object' && data.order !== null) ? data.order : {};
  const paymentMethods = Array.isArray(data.paymentMethods) ? data.paymentMethods : [];
  const walletBalance = parseFloat(data.walletBalance) || 0;
  const lang = data.lang || 'ar';

  let currentSubtotal = (order && order.subtotal_jd) ? parseFloat(order.subtotal_jd) : 0;
  let currentDiscount = (order && order.discount_amount_jd) ? parseFloat(order.discount_amount_jd) : 0;
  let currentTotal = (order && order.total_jd) ? parseFloat(order.total_jd) : 0;
  let selectedPaymentMethod = null;
  let walletUsed = 0;

  // Initialize
  document.addEventListener('DOMContentLoaded', function () {
    console.log('[CHECKOUT] Initializing...');

    initQuantityControls();
    initPaymentMethod();
    initDiscountCode();
    initWallet();
    initNotes();
    initFileUpload();

    console.log('[CHECKOUT] Initialized');
  });

  // Quantity Controls
  function initQuantityControls() {
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.qty-btn, .remove-btn');
      if (!btn) return;

      const productId = btn.dataset.productId;
      const action = btn.dataset.action;

      if (!productId || !action) return;
      if (btn.disabled) return;

      if (action === 'remove') {
        removeItem(productId);
      } else if (action === 'increase' || action === 'decrease') {
        updateQuantity(productId, action);
      }
    });
  }

  function updateQuantity(productId, action) {
    const qtyEl = document.getElementById('qty-' + productId);
    if (!qtyEl) return;

    let currentQty = parseInt(qtyEl.textContent) || 1;
    let newQty = action === 'increase' ? currentQty + 1 : currentQty - 1;
    if (newQty < 1) newQty = 1;

    fetch('/cart/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity: newQty })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          window.location.reload();
        } else {
          alert(data.message || (lang === 'en' ? 'Failed to update quantity' : 'فشل تحديث الكمية'));
        }
      })
      .catch(err => {
        console.error('[CHECKOUT] Update error:', err);
        window.location.reload();
      });
  }

  function removeItem(productId) {
    if (!confirm(lang === 'en' ? 'Remove this item?' : 'إزالة هذا العنصر؟')) return;

    fetch('/cart/remove', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          window.location.reload();
        } else {
          alert(data.message || (lang === 'en' ? 'Failed to remove item' : 'فشل حذف العنصر'));
        }
      })
      .catch(err => {
        console.error('[CHECKOUT] Remove error:', err);
        window.location.reload();
      });
  }

  // Payment Method Selection
  function initPaymentMethod() {
    const select = document.getElementById('payment-method-select');
    if (!select) return;

    select.addEventListener('change', function () {
      const selectedOption = this.options[this.selectedIndex];
      const methodId = selectedOption ? selectedOption.dataset.methodId : null;
      const cleanValue = this.value;

      if (methodId) {
        const method = paymentMethods.find(m => String(m.id) === methodId);
        if (method) {
          selectedPaymentMethod = method;
          updatePaymentInstructions(cleanValue);
          updatePaymentFee();
          updateSubmitForms();
        }
      } else {
        selectedPaymentMethod = null;
        updatePaymentInstructions('');
        updatePaymentFee();
        updateSubmitForms();
      }
    });
  }

  function updatePaymentInstructions(methodValue) {
    const placeholder = document.getElementById('instructions-placeholder');
    const blocks = document.querySelectorAll('.payment-instruction-block');

    blocks.forEach(block => {
      block.style.display = 'none';
    });

    if (!methodValue || methodValue === '') {
      if (placeholder) placeholder.style.display = 'block';
      return;
    }

    if (placeholder) placeholder.style.display = 'none';

    const target = document.querySelector(`.payment-instruction-block[data-method="${methodValue}"]`);
    if (target) {
      target.style.display = 'block';
    }
  }

  function updatePaymentFee() {
    const feeRow = document.getElementById('payment-fee-row');
    const feeAmount = document.getElementById('payment-fee-amount');
    const finalTotalRow = document.getElementById('final-total-row');
    const finalTotalAmount = document.getElementById('final-total-amount');

    if (!selectedPaymentMethod) {
      if (feeRow) feeRow.style.display = 'none';
      if (finalTotalAmount) {
        finalTotalAmount.textContent = (currentTotal - walletUsed).toFixed(2) + ' JD';
      }
      return;
    }

    let fee = 0;
    const baseTotal = currentTotal;

    if (selectedPaymentMethod.fee_percent > 0) {
      fee += (baseTotal * parseFloat(selectedPaymentMethod.fee_percent) / 100);
    }
    if (selectedPaymentMethod.fee_amount > 0) {
      fee += parseFloat(selectedPaymentMethod.fee_amount);
    }

    const totalWithFee = baseTotal + fee;
    const finalRemaining = Math.max(0, totalWithFee - walletUsed);

    if (feeRow) {
      feeRow.style.display = fee > 0 ? 'flex' : 'none';
      if (feeAmount) feeAmount.textContent = fee.toFixed(2) + ' JD';
    }

    if (finalTotalAmount) {
      finalTotalAmount.textContent = finalRemaining.toFixed(2) + ' JD';
    }
  }

  function updateSubmitForms() {
    const proofForm = document.getElementById('checkout-form-proof');
    const noProofForm = document.getElementById('checkout-form-no-proof');
    const proofMethodId = document.getElementById('proof-payment-method-id');
    const noProofMethodId = document.getElementById('no-proof-payment-method-id');

    if (!selectedPaymentMethod) {
      if (proofForm) proofForm.style.display = 'none';
      if (noProofForm) noProofForm.style.display = 'none';
      return;
    }

    const methodId = selectedPaymentMethod.id;
    const requiresProof = selectedPaymentMethod.requires_proof === 1 || selectedPaymentMethod.requires_proof === '1';
    const totalWithFee = currentTotal + (selectedPaymentMethod.fee_percent > 0 ? currentTotal * selectedPaymentMethod.fee_percent / 100 : 0) + (selectedPaymentMethod.fee_amount || 0);
    const finalRemaining = Math.max(0, totalWithFee - walletUsed);
    const isFullyCovered = finalRemaining <= 0.01;

    if (isFullyCovered || !requiresProof) {
      if (proofForm) proofForm.style.display = 'none';
      if (noProofForm) {
        noProofForm.style.display = 'block';
        if (noProofMethodId) noProofMethodId.value = methodId;
      }
    } else {
      if (noProofForm) noProofForm.style.display = 'none';
      if (proofForm) {
        proofForm.style.display = 'block';
        if (proofMethodId) proofMethodId.value = methodId;
      }
    }
  }

  // Discount Code
  function initDiscountCode() {
    const applyBtn = document.getElementById('apply-discount-btn');
    const removeBtn = document.getElementById('remove-discount-btn');
    const input = document.getElementById('discount-code-input');

    if (applyBtn && input) {
      applyBtn.addEventListener('click', applyDiscount);
      input.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') applyDiscount();
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener('click', removeDiscount);
    }
  }

  function applyDiscount() {
    const input = document.getElementById('discount-code-input');
    if (!input) return;

    const code = input.value.trim();
    if (!code) {
      alert(lang === 'en' ? 'Please enter a discount code' : 'يرجى إدخال كود الخصم');
      return;
    }

    fetch('/checkout/apply-discount', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ discount_code: code })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          window.location.reload();
        } else {
          alert(data.message || (lang === 'en' ? 'Invalid discount code' : 'كود خصم غير صحيح'));
        }
      })
      .catch(err => {
        console.error('[CHECKOUT] Discount error:', err);
        alert(lang === 'en' ? 'Error applying discount' : 'خطأ في تطبيق الخصم');
      });
  }

  function removeDiscount() {
    fetch('/checkout/remove-discount', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          window.location.reload();
        }
      })
      .catch(err => {
        console.error('[CHECKOUT] Remove discount error:', err);
      });
  }

  // Wallet
  function initWallet() {
    const checkbox = document.getElementById('use-wallet-checkbox');
    if (!checkbox) return;

    checkbox.addEventListener('change', function () {
      const useWallet = this.checked;

      if (useWallet && walletBalance > 0) {
        const totalWithFee = selectedPaymentMethod ?
          (currentTotal + (selectedPaymentMethod.fee_percent > 0 ? currentTotal * selectedPaymentMethod.fee_percent / 100 : 0) + (selectedPaymentMethod.fee_amount || 0)) :
          currentTotal;
        walletUsed = Math.min(walletBalance, totalWithFee);
      } else {
        walletUsed = 0;
      }

      updatePaymentFee();
      updateSubmitForms();
      updateWalletHiddenFields();
    });
  }

  function updateWalletHiddenFields() {
    const proofUseWallet = document.getElementById('proof-use-wallet');
    const noProofUseWallet = document.getElementById('no-proof-use-wallet');
    const checkbox = document.getElementById('use-wallet-checkbox');
    const useWallet = checkbox ? checkbox.checked : false;

    if (proofUseWallet) proofUseWallet.value = useWallet ? '1' : '0';
    if (noProofUseWallet) noProofUseWallet.value = useWallet ? '1' : '0';
  }

  // Notes
  function initNotes() {
    const notesInput = document.getElementById('order-notes');
    if (!notesInput) return;

    let timeout;
    notesInput.addEventListener('input', function () {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        saveNotes(this.value);
      }, 1000);
    });
  }

  function saveNotes(notes) {
    fetch('/checkout/update-notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes })
    })
      .catch(err => {
        console.error('[CHECKOUT] Save notes error:', err);
      });
  }

  // File Upload
  function initFileUpload() {
    const fileInput = document.getElementById('proof-file');
    const fileName = document.getElementById('proof-file-name');

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
          if (fileName) fileName.textContent = this.files[0].name;
        } else {
          if (fileName) fileName.textContent = lang === 'en' ? 'Choose File' : 'اختر ملف';
        }
      });
    }

    const proofForm = document.getElementById('checkout-form-proof');
    if (proofForm) {
      proofForm.addEventListener('submit', function (e) {
        const hasFile = fileInput && fileInput.files && fileInput.files[0];
        if (!hasFile) {
          e.preventDefault();
          alert(lang === 'en' ? 'Please attach payment proof' : 'يرجى إرفاق إثبات الدفع');
        }
      });
    }

    const noProofForm = document.getElementById('checkout-form-no-proof');
    if (noProofForm) {
      noProofForm.addEventListener('submit', function () {
        // Additional cleanup or prep if needed
      });
    }
  }
})();

