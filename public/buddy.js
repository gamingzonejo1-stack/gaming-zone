// Buddy Chat Widget - FAQ Bot
(function () {
  'use strict';

  const buddyButton = document.getElementById('buddy-button');
  const buddyPanel = document.getElementById('buddy-panel');
  const buddyClose = document.getElementById('buddy-close');
  const buddyInput = document.getElementById('buddy-input');
  const buddySend = document.getElementById('buddy-send');
  const buddyMessages = document.getElementById('buddy-messages');

  if (!buddyButton || !buddyPanel) return; // Exit if elements don't exist

  let isOpen = false;
  const lang = document.documentElement.lang || 'ar';
  const isAr = lang === 'ar';

  // FAQ Database (Arabic + English)
  const faqs = {
    ar: {
      delivery: {
        keywords: ['تسليم', 'متى', 'وقت', 'مدة', 'متى يوصل', 'متى يصل', 'delivery', 'time', 'when'],
        answer: '⏱️ وقت التسليم: خلال 24 ساعة من تأكيد الدفع\n\nDelivery time: within 24 hours after payment confirmation'
      },
      activation: {
        keywords: ['تفعيل', 'كيف', 'طريقة', 'حساب', 'ايميل', 'باسورد', 'activation', 'how', 'method', 'account', 'email', 'password'],
        answer: '📧 طريقة التفعيل: سيتم إرسال بيانات الحساب (البريد الإلكتروني وكلمة المرور) إلى بريدك الإلكتروني\n\nActivation method: Account credentials (email and password) will be sent to your email'
      },
      platforms: {
        keywords: ['منصة', 'منصات', 'بلايستيشن', 'اكس بوكس', 'بي سي', 'ps4', 'ps5', 'xbox', 'pc', 'platform', 'platforms'],
        answer: '🎮 المنصات المدعومة: PS4, PS5, Xbox, PC\n\nSupported platforms: PS4, PS5, Xbox, PC'
      },
      warranty: {
        keywords: ['ضمان', 'ضمانة', 'كفالة', 'guarantee', 'warranty'],
        answer: '✅ الضمان: نضمن صحة الحساب والتفعيل. في حالة وجود مشكلة، يرجى فتح تذكرة دعم\n\nWarranty: We guarantee account validity and activation. If there\'s an issue, please open a support ticket'
      },
      payment: {
        keywords: ['دفع', 'كليك', 'cliq', 'payment', 'proof', 'إثبات', 'رفع'],
        answer: '💳 طريقة الدفع: أرسل المبلغ إلى CliQ ID المذكور، ثم ارفع صورة إثبات الدفع\n\nPayment: Send amount to the CliQ ID mentioned, then upload payment proof image'
      },
      contact: {
        keywords: ['تواصل', 'اتصال', 'واتساب', 'انستقرام', 'ايميل', 'دعم', 'contact', 'support', 'whatsapp', 'instagram', 'email'],
        answer: '📞 التواصل:\n• واتساب: 962791785964\n• انستقرام: @GamingZoneJo\n• ايميل: support@gamingzone.com\n\nContact:\n• WhatsApp: 962791785964\n• Instagram: @GamingZoneJo\n• Email: support@gamingzone.com'
      },
      refund: {
        keywords: ['استرجاع', 'استرداد', 'refund', 'return'],
        answer: '💰 سياسة الاسترجاع: المنتجات الرقمية قابلة للاسترجاع فقط إذا لم يتم التسليم أو كان المفتاح غير صالح\n\nRefund policy: Digital goods are refundable only if not delivered or key is invalid'
      },
      '2fa': {
        keywords: ['2fa', 'تحقق', 'خطوتين', 'two factor', 'verification'],
        answer: '🔐 رموز التحقق بخطوتين (2FA): بعد استلام الحساب، يرجى فتح تذكرة دعم للحصول على رموز 2FA\n\n2FA codes: After receiving the account, please open a support ticket to get 2FA codes'
      }
    },
    en: {
      delivery: {
        keywords: ['delivery', 'time', 'when', 'how long', 'duration'],
        answer: '⏱️ Delivery time: within 24 hours after payment confirmation\n\nوقت التسليم: خلال 24 ساعة من تأكيد الدفع'
      },
      activation: {
        keywords: ['activation', 'how', 'method', 'account', 'email', 'password', 'credentials'],
        answer: '📧 Activation method: Account credentials (email and password) will be sent to your email\n\nطريقة التفعيل: سيتم إرسال بيانات الحساب (البريد الإلكتروني وكلمة المرور) إلى بريدك الإلكتروني'
      },
      platforms: {
        keywords: ['platform', 'platforms', 'ps4', 'ps5', 'xbox', 'pc'],
        answer: '🎮 Supported platforms: PS4, PS5, Xbox, PC\n\nالمنصات المدعومة: PS4, PS5, Xbox, PC'
      },
      warranty: {
        keywords: ['warranty', 'guarantee'],
        answer: '✅ Warranty: We guarantee account validity and activation. If there\'s an issue, please open a support ticket\n\nالضمان: نضمن صحة الحساب والتفعيل. في حالة وجود مشكلة، يرجى فتح تذكرة دعم'
      },
      payment: {
        keywords: ['payment', 'cliq', 'proof', 'upload'],
        answer: '💳 Payment: Send amount to the CliQ ID mentioned, then upload payment proof image\n\nطريقة الدفع: أرسل المبلغ إلى CliQ ID المذكور، ثم ارفع صورة إثبات الدفع'
      },
      contact: {
        keywords: ['contact', 'support', 'whatsapp', 'instagram', 'email', 'help'],
        answer: '📞 Contact:\n• WhatsApp: 962791785964\n• Instagram: @GamingZoneJo\n• Email: support@gamingzone.com\n\nالتواصل:\n• واتساب: 962791785964\n• انستقرام: @GamingZoneJo\n• ايميل: support@gamingzone.com'
      },
      refund: {
        keywords: ['refund', 'return'],
        answer: '💰 Refund policy: Digital goods are refundable only if not delivered or key is invalid\n\nسياسة الاسترجاع: المنتجات الرقمية قابلة للاسترجاع فقط إذا لم يتم التسليم أو كان المفتاح غير صالح'
      },
      '2fa': {
        keywords: ['2fa', 'two factor', 'verification', 'code'],
        answer: '🔐 2FA codes: After receiving the account, please open a support ticket to get 2FA codes\n\nرموز التحقق بخطوتين (2FA): بعد استلام الحساب، يرجى فتح تذكرة دعم للحصول على رموز 2FA'
      }
    }
  };

  // Default messages
  const defaultMessages = {
    ar: {
      greeting: 'مرحبا! أنا Buddy 💬\nكيف يمكنني مساعدتك؟\n\nHello! I\'m Buddy 💬\nHow can I help you?',
      notFound: 'عذراً، لم أفهم سؤالك. جرب:\n• وقت التسليم\n• طريقة التفعيل\n• المنصات المدعومة\n• طريقة الدفع\n• التواصل\n\nSorry, I didn\'t understand. Try:\n• Delivery time\n• Activation method\n• Supported platforms\n• Payment method\n• Contact',
      error: 'حدث خطأ. يرجى المحاولة مرة أخرى.\n\nAn error occurred. Please try again.'
    },
    en: {
      greeting: 'Hello! I\'m Buddy 💬\nHow can I help you?\n\nمرحبا! أنا Buddy 💬\nكيف يمكنني مساعدتك؟',
      notFound: 'Sorry, I didn\'t understand. Try:\n• Delivery time\n• Activation method\n• Supported platforms\n• Payment method\n• Contact\n\nعذراً، لم أفهم سؤالك. جرب:\n• وقت التسليم\n• طريقة التفعيل\n• المنصات المدعومة\n• طريقة الدفع\n• التواصل',
      error: 'An error occurred. Please try again.\n\nحدث خطأ. يرجى المحاولة مرة أخرى.'
    }
  };

  // Find answer based on keywords
  function findAnswer(message) {
    const messageLower = message.toLowerCase();
    const currentFaqs = faqs[lang] || faqs.en;

    // Check each FAQ category
    for (const [key, faq] of Object.entries(currentFaqs)) {
      for (const keyword of faq.keywords) {
        if (messageLower.includes(keyword.toLowerCase())) {
          return faq.answer;
        }
      }
    }

    return null;
  }

  // Add message to chat
  function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `buddy-message ${isUser ? 'user' : 'bot'}`;
    messageDiv.textContent = text;
    buddyMessages.appendChild(messageDiv);
    buddyMessages.scrollTop = buddyMessages.scrollHeight;
  }

  // Send message
  function sendMessage() {
    const message = buddyInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, true);
    buddyInput.value = '';

    // Find answer
    const answer = findAnswer(message);

    if (answer) {
      // Show answer immediately
      setTimeout(() => {
        addMessage(answer, false);
      }, 500);
    } else {
      // Try backend API
      fetch('/buddy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message, lang })
      })
        .then(res => res.json())
        .then(data => {
          addMessage(data.reply || defaultMessages[lang].notFound, false);
        })
        .catch(() => {
          addMessage(defaultMessages[lang].notFound, false);
        });
    }
  }

  // Toggle panel
  function togglePanel() {
    isOpen = !isOpen;
    buddyPanel.style.display = isOpen ? 'flex' : 'none';

    if (isOpen && buddyMessages.children.length === 0) {
      // Show greeting
      setTimeout(() => {
        addMessage(defaultMessages[lang].greeting, false);
      }, 300);
    }

    if (isOpen) {
      buddyInput.focus();
    }
  }

  // Event listeners
  buddyButton.addEventListener('click', togglePanel);
  buddyClose.addEventListener('click', togglePanel);
  buddySend.addEventListener('click', sendMessage);
  buddyInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // Close on outside click (optional)
  document.addEventListener('click', (e) => {
    if (isOpen && !buddyPanel.contains(e.target) && !buddyButton.contains(e.target)) {
      togglePanel();
    }
  });
})();
