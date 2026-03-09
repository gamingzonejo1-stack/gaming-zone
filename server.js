require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const multer = require('multer');
const nodemailer = require('nodemailer');
const fs = require('fs');

// Import admin route modules
const slideshowRoutes = require('./routes/admin/slideshow');
const paymentMethodsRoutes = require('./routes/admin/payment-methods');
const policiesRoutes = require('./routes/admin/policies');
const topupMethodsRoutes = require('./routes/admin/topup-methods');
const newsletterRoutes = require('./routes/admin/newsletter');

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files (jpg, jpeg, png, webp) are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: fileFilter
});

// Nodemailer transporter setup with Brevo SMTP
let transporter = null;

// Startup check for SMTP credentials
if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
  console.warn('⚠️  Email disabled: SMTP_USER or SMTP_PASS not set in .env file.');
  console.warn('   App will continue without email functionality.');
  console.warn('   To enable emails, configure Brevo SMTP in .env:');
  console.warn('   - SMTP_HOST=smtp-relay.brevo.com');
  console.warn('   - SMTP_PORT=587 (or 465 for SSL)');
  console.warn('   - SMTP_USER=your-brevo-smtp-login');
  console.warn('   - SMTP_PASS=your-brevo-smtp-key');
  console.warn('   - SMTP_FROM="Gaming Zone <your-verified-email@domain.com>"');
} else {
  // Determine port and secure setting
  const port = parseInt(process.env.SMTP_PORT) || 587;
  const secure = port === 465; // Port 465 uses SSL, port 587 uses STARTTLS

  console.log('📧 Initializing Brevo SMTP transporter...');
  console.log('   Host:', process.env.SMTP_HOST || 'smtp-relay.brevo.com');
  console.log('   Port:', port);
  console.log('   Secure:', secure ? 'Yes (SSL)' : 'No (STARTTLS)');

  // Configure Brevo SMTP transporter with robust settings
  const transporterConfig = {
    host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
    port: port,
    secure: secure, // true for port 465, false for port 587
    requireTLS: !secure, // Require TLS upgrade for port 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
    tls: {
      rejectUnauthorized: false, // Don't reject unauthorized certificates
      minVersion: 'TLSv1.2'
    },
    // Increased timeouts for Windows and slow networks
    connectionTimeout: 15000, // 15 seconds
    greetingTimeout: 15000,   // 15 seconds
    socketTimeout: 15000       // 15 seconds
  };

  transporter = nodemailer.createTransport(transporterConfig);

  // Verify connection on startup (non-blocking, logs only - does NOT disable email)
  console.log('📧 Starting SMTP verification (non-blocking)...');
  const verifyTimeout = setTimeout(() => {
    console.warn('⚠️  SMTP verification timeout (15s). Email will still be attempted on send.');
    console.warn('   This is normal on slow networks. Email sending will retry when triggered.');
  }, 15000);

  transporter.verify((error, success) => {
    clearTimeout(verifyTimeout);

    if (error) {
      // Log warning but DO NOT disable email - it will retry on first send
      console.warn('⚠️  SMTP verify failed:', error.message);
      console.warn('   Email will still be attempted on send. This may be a temporary network issue.');

      // Provide specific error messages for common issues
      if (error.message.includes('Connection closed') || error.message.includes('ECONNRESET')) {
        console.warn('   [DEBUG] Error type: Connection closed/reset');
        console.warn('   [DEBUG] Common causes: Wrong credentials, network issue, or firewall');
      } else if (error.message.includes('535') || error.message.includes('BadCredentials') || error.message.includes('Username and Password not accepted') || error.message.includes('Authentication failed')) {
        console.warn('   [DEBUG] Error type: Authentication failed');
        console.warn('   [DEBUG] Check: SMTP_USER should be Brevo login email, SMTP_PASS should be SMTP key');
      } else if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
        console.warn('   [DEBUG] Error type: Connection timeout/refused');
        console.warn('   [DEBUG] Check: Internet connection, firewall, SMTP_HOST, SMTP_PORT');
      } else {
        console.warn('   [DEBUG] Error code:', error.code || 'N/A');
        console.warn('   [DEBUG] Error message:', error.message);
      }

      // DO NOT set emailEnabled = false - email will still attempt sending
      console.warn('   Email sending will be attempted when triggered (order, ticket, etc.)');
    } else {
      console.log('✅ SMTP connection verified successfully');
      console.log('   Email sending is ready.');
    }
  });
}

// Database setup
const db = new sqlite3.Database('./data.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Safe column addition helper
function addColumnIfNotExists(table, column, definition) {
  db.all(`PRAGMA table_info(${table})`, [], (err, rows) => {
    if (err) return;
    if (!rows || !Array.isArray(rows)) return;
    const columns = rows.map(r => r.name);
    if (!columns.includes(column)) {
      db.run(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`, (err) => {
        if (err && !err.message.includes('duplicate column')) {
          console.error(`Error adding column ${column} to ${table}:`, err);
        }
      });
    }
  });
}

function initializeDatabase() {
  // Users table with all fields
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    provider TEXT DEFAULT 'local',
    provider_id TEXT,
    email TEXT UNIQUE,
    password_hash TEXT,
    name TEXT,
    phone TEXT,
    is_verified INTEGER DEFAULT 0,
    verification_code TEXT,
    verification_expires DATETIME,
    reset_code TEXT,
    reset_expires DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    addColumnIfNotExists('users', 'phone', 'TEXT');
    addColumnIfNotExists('users', 'is_verified', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('users', 'verification_code', 'TEXT');
    addColumnIfNotExists('users', 'verification_expires', 'DATETIME');
    addColumnIfNotExists('users', 'reset_code', 'TEXT');
    addColumnIfNotExists('users', 'reset_expires', 'DATETIME');
    addColumnIfNotExists('users', 'is_banned', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('users', 'store_credit', 'REAL DEFAULT 0');
    addColumnIfNotExists('users', 'twofa_enabled', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('users', 'preferred_lang', 'TEXT DEFAULT \'ar\'');
    addColumnIfNotExists('users', 'email_marketing', 'INTEGER DEFAULT 1');
    addColumnIfNotExists('users', 'email_security', 'INTEGER DEFAULT 1');
    addColumnIfNotExists('users', 'email_orders', 'INTEGER DEFAULT 1');
    addColumnIfNotExists('users', 'is_deleted', 'INTEGER DEFAULT 0');
  });

  // Admin users table (new multi-admin system)
  db.run(`CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password_hash TEXT,
    role TEXT DEFAULT 'superadmin',
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    // Create default superadmin if none exists
    db.get("SELECT id FROM admin_users WHERE username = ?", ['admin'], (err, row) => {
      if (!row) {
        bcrypt.hash('admin123', 10, (err, hash) => {
          if (!err) {
            db.run(`INSERT INTO admin_users (username, email, password_hash, role, is_active) 
                    VALUES (?, ?, ?, ?, ?)`,
              ['admin', 'admin@GamingZone.local', hash, 'superadmin', 1],
              () => console.log('Default admin created: username=admin, password=admin123')
            );
          }
        });
      }
    });
  });

  // Admin permissions table
  db.run(`CREATE TABLE IF NOT EXISTS admin_permissions (
    role TEXT PRIMARY KEY,
    can_manage_products INTEGER DEFAULT 0,
    can_manage_orders INTEGER DEFAULT 0,
    can_manage_tickets INTEGER DEFAULT 0,
    can_manage_discounts INTEGER DEFAULT 0,
    can_manage_pages INTEGER DEFAULT 0,
    can_manage_admins INTEGER DEFAULT 0,
    can_manage_site INTEGER DEFAULT 0
  )`, () => {
    addColumnIfNotExists('admin_permissions', 'can_manage_site', 'INTEGER DEFAULT 0');

    // Seed default permissions
    const roles = {
      'superadmin': { products: 1, orders: 1, tickets: 1, discounts: 1, pages: 1, admins: 1, site: 1 },
      'manager': { products: 1, orders: 1, tickets: 1, discounts: 1, pages: 1, admins: 0, site: 0 },
      'orders': { products: 0, orders: 1, tickets: 0, discounts: 0, pages: 0, admins: 0, site: 0 },
      'products': { products: 1, orders: 0, tickets: 0, discounts: 0, pages: 0, admins: 0, site: 0 },
      'support': { products: 0, orders: 0, tickets: 1, discounts: 0, pages: 0, admins: 0, site: 0 },
      'discounts': { products: 0, orders: 0, tickets: 0, discounts: 1, pages: 0, admins: 0, site: 0 }
    };

    Object.keys(roles).forEach(role => {
      const perms = roles[role];
      db.run(`INSERT OR REPLACE INTO admin_permissions 
              (role, can_manage_products, can_manage_orders, can_manage_tickets, 
               can_manage_discounts, can_manage_pages, can_manage_admins, can_manage_site) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [role, perms.products, perms.orders, perms.tickets, perms.discounts, perms.pages, perms.admins, perms.site]
      );
    });
  });

  // Products table with bilingual support
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    name_ar TEXT,
    name_en TEXT,
    platform TEXT,
    price_jd REAL,
    type TEXT,
    active INTEGER DEFAULT 1,
    description_ar TEXT,
    description_en TEXT,
    image_url TEXT
  )`, () => {
    addColumnIfNotExists('products', 'name_ar', 'TEXT');
    addColumnIfNotExists('products', 'name_en', 'TEXT');
    addColumnIfNotExists('products', 'description_ar', 'TEXT');
    addColumnIfNotExists('products', 'description_en', 'TEXT');
    addColumnIfNotExists('products', 'image_url', 'TEXT');
    // Hot/Best Deals - use standardized column names
    addColumnIfNotExists('products', 'hot_deal', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('products', 'best_seller', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('products', 'is_hot_deal', 'INTEGER DEFAULT 0'); // Legacy support
    addColumnIfNotExists('products', 'is_best_seller', 'INTEGER DEFAULT 0'); // Legacy support
    // Sale pricing
    addColumnIfNotExists('products', 'on_sale', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('products', 'sale_price_jd', 'REAL');
    addColumnIfNotExists('products', 'old_price_jd', 'REAL');
    addColumnIfNotExists('products', 'price_highlight_green', 'INTEGER DEFAULT 0');
    // Stock system
    addColumnIfNotExists('products', 'track_stock', 'INTEGER DEFAULT 1'); // Default to tracking
    addColumnIfNotExists('products', 'stock', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('products', 'productType', 'TEXT DEFAULT \'game\'');
    addColumnIfNotExists('products', 'display_order', 'INTEGER DEFAULT 9999'); // Display order (lower = first)

    // Feature Extensions: Filtering & Instant Delivery
    addColumnIfNotExists('products', 'category_group', 'TEXT DEFAULT \'Games\'');
    addColumnIfNotExists('products', 'duration_edition', 'TEXT');
    addColumnIfNotExists('products', 'instant_delivery', 'TEXT DEFAULT \'no\'');
  });

  // Product images table (gallery)
  db.run(`CREATE TABLE IF NOT EXISTS product_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    image_path TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    console.log('Product images table ready');
  });

  // Orders table with checkout fields
  // Note: order_number uniqueness handled in application code (SQLite limitation for ALTER TABLE)
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number TEXT,
    user_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER DEFAULT 1,
    subtotal_jd REAL,
    discount_code TEXT,
    discount_amount_jd REAL DEFAULT 0,
    total_jd REAL,
    payment_status TEXT DEFAULT 'Unpaid',
    notes TEXT,
    status TEXT DEFAULT 'New',
    status_message TEXT,
    delivery_notes TEXT,
    delivery_credentials TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    // Add order_number without UNIQUE constraint (SQLite limitation)
    addColumnIfNotExists('orders', 'order_number', 'TEXT');
    addColumnIfNotExists('orders', 'quantity', 'INTEGER DEFAULT 1');
    addColumnIfNotExists('orders', 'subtotal_jd', 'REAL');
    addColumnIfNotExists('orders', 'discount_code', 'TEXT');
    addColumnIfNotExists('orders', 'discount_amount_jd', 'REAL DEFAULT 0');
    addColumnIfNotExists('orders', 'total_jd', 'REAL');
    addColumnIfNotExists('orders', 'payment_status', 'TEXT DEFAULT \'Unpaid\'');
    addColumnIfNotExists('orders', 'status_message', 'TEXT');
    addColumnIfNotExists('orders', 'delivery_notes', 'TEXT');
    addColumnIfNotExists('orders', 'delivery_credentials', 'TEXT');
    // Per-order security notice fields
    addColumnIfNotExists('orders', 'security_notice_enabled', 'INTEGER DEFAULT 1');
    addColumnIfNotExists('orders', 'security_notice_custom', 'TEXT');
    addColumnIfNotExists('orders', 'payment_method_id', 'INTEGER');
    addColumnIfNotExists('orders', 'payment_fee', 'REAL DEFAULT 0');
    addColumnIfNotExists('orders', 'wallet_amount_used', 'REAL DEFAULT 0');
    addColumnIfNotExists('orders', 'promoOrder', 'INTEGER DEFAULT 0');
    addColumnIfNotExists('orders', 'promoCodeId', 'INTEGER');

    // Generate order numbers for existing orders that don't have one
    db.all("SELECT id FROM orders WHERE order_number IS NULL OR order_number = ''", [], (err, orders) => {
      if (!err && orders && orders.length > 0) {
        orders.forEach((order, index) => {
          // Use timestamp + index + order.id to ensure uniqueness
          const orderNumber = 'MG-' + Date.now() + '-' + index + '-' + order.id;
          db.run("UPDATE orders SET order_number = ? WHERE id = ?", [orderNumber, order.id], (updateErr) => {
            if (updateErr) {
              console.error('Error updating order number for order', order.id, updateErr);
            }
          });
        });
      }
    });
  });

  // Discounts table
  db.run(`CREATE TABLE IF NOT EXISTS discounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE,
    type TEXT,
    value REAL,
    product_id INTEGER,
    max_uses_total INTEGER DEFAULT 0,
    max_uses_per_user INTEGER DEFAULT 1,
    used_count INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1,
    starts_at DATETIME,
    ends_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Discount uses table
  db.run(`CREATE TABLE IF NOT EXISTS discount_uses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    discount_id INTEGER,
    user_id INTEGER,
    order_id INTEGER,
    used_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Promo codes table
  db.run(`CREATE TABLE IF NOT EXISTS promo_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    type TEXT NOT NULL,
    amountJD REAL,
    productId INTEGER,
    maxUses INTEGER DEFAULT 0,
    usesCount INTEGER DEFAULT 0,
    expiresAt DATETIME,
    isActive INTEGER DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Promo redemptions table
  db.run(`CREATE TABLE IF NOT EXISTS promo_redemptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    promoId INTEGER REFERENCES promo_codes(id),
    userId INTEGER REFERENCES users(id),
    redeemedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    effectJson TEXT
  )`);

  // Tickets table
  db.run(`CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    email TEXT,
    subject TEXT,
    status TEXT DEFAULT 'Open',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    addColumnIfNotExists('tickets', 'email', 'TEXT');
    // Remove old columns if they exist (migrated to ticket_messages)
    // Keep for backward compatibility but don't use
  });

  // Ticket messages table (thread system)
  db.run(`CREATE TABLE IF NOT EXISTS ticket_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id INTEGER REFERENCES tickets(id),
    sender_type TEXT NOT NULL,
    sender_id INTEGER,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Email requests table (for manual email responses)
  db.run(`CREATE TABLE IF NOT EXISTS email_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    inquiry TEXT NOT NULL,
    status TEXT DEFAULT 'Pending',
    admin_notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Homepage slides table (admin editable carousel)
  db.run(`CREATE TABLE IF NOT EXISTS slides (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_path TEXT NOT NULL,
    title_ar TEXT,
    title_en TEXT,
    subtitle_ar TEXT,
    subtitle_en TEXT,
    link_url TEXT,
    sort_order INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // OTP requests table (for secure OTP management)
  db.run(`CREATE TABLE IF NOT EXISTS otp_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    email TEXT NOT NULL,
    purpose TEXT NOT NULL,
    code_hash TEXT NOT NULL,
    attempts INTEGER DEFAULT 0,
    expires_at DATETIME NOT NULL,
    last_sent_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Reviews table
  db.run(`CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    order_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id)
  )`);

  // Add order_id and updated_at columns if they don't exist (migration)
  addColumnIfNotExists('reviews', 'order_id', 'INTEGER');
  addColumnIfNotExists('reviews', 'updated_at', 'DATETIME DEFAULT CURRENT_TIMESTAMP');

  // Wallet transactions table
  db.run(`CREATE TABLE IF NOT EXISTS wallet_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    amount REAL NOT NULL,
    type TEXT NOT NULL,
    ref TEXT,
    note TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Wallet topup requests table
  db.run(`CREATE TABLE IF NOT EXISTS wallet_topup_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    amount REAL NOT NULL,
    payment_method_id INTEGER REFERENCES payment_methods(id),
    proof_image TEXT,
    status TEXT DEFAULT 'Pending' CHECK(status IN ('Pending', 'Approved', 'Rejected')),
    admin_notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Topup payment methods table (separate from product checkout methods)
  db.run(`CREATE TABLE IF NOT EXISTS topup_payment_methods (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    details_ar TEXT,
    details_en TEXT,
    fee_amount REAL DEFAULT 0,
    fee_percent REAL DEFAULT 0,
    requires_proof INTEGER DEFAULT 1,
    active INTEGER DEFAULT 1,
    display_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Migration: add payment_method column to wallet_topup_requests if it doesn't exist
  addColumnIfNotExists('wallet_topup_requests', 'payment_method', 'TEXT');
  addColumnIfNotExists('wallet_topup_requests', 'proof_path', 'TEXT');

  // Seed default top-up methods if table is empty
  db.get("SELECT COUNT(*) as count FROM topup_payment_methods", [], (err, row) => {
    if (!err && row && row.count === 0) {
      db.run(`INSERT INTO topup_payment_methods (name_ar, name_en, details_ar, details_en, display_order) VALUES 
        ('زين كاش (Zain Cash)', 'Zain Cash', 'رقم المحفظة: 079xxxxxxx\nاسم صاحب المحفظة: Gaming Zone', 'Wallet Number: 079xxxxxxx\nOwner: Gaming Zone', 1),
        ('تحويل بنكي (Bank Transfer)', 'Bank Transfer', 'رقم الحساب (IBAN): JOxx xxxx xxxx xxxx xxxx xxxx\nاسم البنك: بنك الإسكان', 'IBAN Account: JOxx xxxx xxxx xxxx xxxx xxxx\nBank Name: Housing Bank', 2)`);
    }
  });

  // Notification logs table
  db.run(`CREATE TABLE IF NOT EXISTS notification_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    admin_id INTEGER REFERENCES admin_users(id),
    target_group TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    recipients_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Login activity table
  db.run(`CREATE TABLE IF NOT EXISTS login_activity (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    ip TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Pages table
  db.run(`CREATE TABLE IF NOT EXISTS pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE,
    title_ar TEXT,
    title_en TEXT,
    content_ar TEXT,
    content_en TEXT
  )`, () => {
    db.get("SELECT id FROM pages WHERE slug = ?", ['about'], (err, row) => {
      if (!row) {
        db.run(`INSERT INTO pages (slug, title_ar, title_en, content_ar, content_en) 
                VALUES (?, ?, ?, ?, ?)`,
          ['about', 'من نحن', 'About Us', 'مرحباً بكم في Gaming Zone', 'Welcome to Gaming Zone']
        );
      }
    });
  });

  // Site settings table for admin-editable settings
  db.run(`CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE,
    value TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    // Initialize security notice settings if they don't exist
    const defaultSettings = [
      { key: 'email_security_notice_enabled', value: '0' },
      { key: 'email_security_notice_ar', value: '' },
      { key: 'email_security_notice_en', value: '' },
      { key: 'site_name', value: 'Gaming Zone' },
      { key: 'site_logo', value: '/images/logo.png' },
      { key: 'maintenance_mode', value: '0' },
      { key: 'contact_email', value: 'support@gamingzone.com' },
      { key: 'contact_phone', value: '+962 000 000 000' },
      { key: 'facebook_url', value: '#' },
      { key: 'instagram_url', value: '#' },
      { key: 'whatsapp_number', value: '#' },
      { key: 'tiktok_url', value: '#' },
      { key: 'footer_text_ar', value: 'جميع الحقوق محفوظة' },
      { key: 'footer_text_en', value: 'All rights reserved' }
    ];

    defaultSettings.forEach(setting => {
      db.get("SELECT id FROM site_settings WHERE key = ?", [setting.key], (err, row) => {
        if (!row) {
          db.run(`INSERT INTO site_settings (key, value) VALUES (?, ?)`, [setting.key, setting.value]);
        }
      });
    });
  });

  // Payment proofs table
  db.run(`CREATE TABLE IF NOT EXISTS payment_proofs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    order_id INTEGER,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Product images table (multiple images per product)
  db.run(`CREATE TABLE IF NOT EXISTS product_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER REFERENCES products(id),
    image_url TEXT,
    display_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Payment methods table
  db.run(`CREATE TABLE IF NOT EXISTS payment_methods (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    details_ar TEXT,
    details_en TEXT,
    instructions_ar TEXT,
    instructions_en TEXT,
    fee_amount REAL DEFAULT 0,
    fee_percent REAL DEFAULT 0,
    requires_proof INTEGER DEFAULT 1,
    active INTEGER DEFAULT 1,
    display_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Migrate instructions to details if details columns don't exist
  addColumnIfNotExists('payment_methods', 'details_ar', 'TEXT');
  addColumnIfNotExists('payment_methods', 'details_en', 'TEXT');

  // Copy instructions to details if details are empty
  db.run(`UPDATE payment_methods SET details_ar = instructions_ar WHERE details_ar IS NULL OR details_ar = ''`);
  db.run(`UPDATE payment_methods SET details_en = instructions_en WHERE details_en IS NULL OR details_en = ''`);

  // Policies table
  db.run(`CREATE TABLE IF NOT EXISTS policies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE,
    slug TEXT UNIQUE,
    title_ar TEXT NOT NULL,
    title_en TEXT NOT NULL,
    content_ar TEXT,
    content_en TEXT,
    active INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Add key column if it doesn't exist (migration)
  addColumnIfNotExists('policies', 'key', 'TEXT');

  // Migrate slug to key if key is NULL
  db.run(`UPDATE policies SET key = slug WHERE key IS NULL AND slug IS NOT NULL`);

  // Insert default policies if they don't exist (only if no policies exist)
  db.get("SELECT COUNT(*) as count FROM policies WHERE key IS NOT NULL", [], (err, result) => {
    if (!err && (!result || result.count === 0)) {
      db.get("SELECT COUNT(*) as total FROM policies", [], (err, totalResult) => {
        if (!err && (!totalResult || totalResult.total === 0)) {
          db.run(`INSERT INTO policies (key, slug, title_ar, title_en, content_ar, content_en) VALUES 
                  ('terms', 'terms', 'الشروط والأحكام', 'Terms & Conditions', 'الشروط والأحكام', 'Terms & Conditions'),
                  ('privacy', 'privacy', 'سياسة الخصوصية', 'Privacy Policy', 'سياسة الخصوصية', 'Privacy Policy'),
                  ('refund', 'refund', 'سياسة الاسترجاع', 'Refund Policy', 'سياسة الاسترجاع', 'Refund Policy')`);
        }
      });
    }
  });

  // Slides table already created above - ensure columns exist
  addColumnIfNotExists('slides', 'title_ar', 'TEXT');
  addColumnIfNotExists('slides', 'title_en', 'TEXT');
  addColumnIfNotExists('slides', 'subtitle_ar', 'TEXT');
  addColumnIfNotExists('slides', 'subtitle_en', 'TEXT');

  // Keep slideshow table for backward compatibility, migrate data if needed
  db.run(`CREATE TABLE IF NOT EXISTS slideshow (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_url TEXT NOT NULL,
    title_ar TEXT,
    title_en TEXT,
    link_url TEXT,
    display_order INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Migrate slideshow to slides if slides is empty
  db.get("SELECT COUNT(*) as count FROM slides", [], (err, result) => {
    if (!err && result && result.count === 0) {
      db.all("SELECT * FROM slideshow", [], (err, slideshowRows) => {
        if (!err && slideshowRows && slideshowRows.length > 0) {
          slideshowRows.forEach(slide => {
            db.run(`INSERT INTO slides (title_ar, title_en, image_path, link_url, active, sort_order, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)`,
              [slide.title_ar || '', slide.title_en || '', slide.image_url, slide.link_url || '', slide.active || 1, slide.display_order || 0, slide.created_at || new Date().toISOString()]);
          });
        }
      });
    }
  });

  // Rate limiting table for IP-based tracking
  db.run(`CREATE TABLE IF NOT EXISTS rate_limits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip_address TEXT NOT NULL,
    endpoint TEXT NOT NULL,
    count INTEGER DEFAULT 1,
    first_request DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_request DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(ip_address, endpoint)
  )`, () => {
    // Clean old entries (older than 1 hour)
    db.run("DELETE FROM rate_limits WHERE last_request < datetime('now', '-1 hour')");
  });

  // Feedback table
  db.run(`CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    name TEXT,
    email TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    rating INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Game requests table
  db.run(`CREATE TABLE IF NOT EXISTS game_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    name TEXT NOT NULL,
    platform TEXT NOT NULL,
    region TEXT,
    edition TEXT,
    budget REAL,
    notes TEXT,
    status TEXT DEFAULT 'new',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // FAQ table
  db.run(`CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question_ar TEXT,
    question_en TEXT,
    answer_ar TEXT,
    answer_en TEXT,
    display_order INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    // Seed default FAQs
    db.get("SELECT COUNT(*) as count FROM faqs", [], (err, row) => {
      if (!err && row && row.count === 0) {
        const defaultFAQs = [
          ['ما هو Gaming Zone؟', 'What is Gaming Zone?', 'Gaming Zone هو متجر رقمي متخصص في حسابات الألعاب الأصلية والخدمات الرقمية للألعاب لـ PS4 و PS5 و Xbox و PC بأسعار تنافسية.', 'Gaming Zone is a digital store specializing in original game accounts and digital gaming services for PS4, PS5, Xbox, and PC at competitive prices.'],
          ['هل الألعاب أصلية؟', 'Are the games original?', 'نعم، جميع الألعاب والخدمات المباعة على Gaming Zone أصلية 100% ومفعّلة رسمياً.', 'Yes, all games and services sold on Gaming Zone are 100% original and officially activated.'],
          ['كيف يتم تفعيل المنتج؟', 'How is the product activated?', 'يتم تسليم المنتجات وتفعيلها باستخدام بريد إلكتروني وكلمة مرور مقدمين، حسب نوع المنتج.', 'Products are delivered and activated using a provided email and password, depending on the product type.'],
          ['كم يستغرق التسليم؟', 'How long does delivery take?', 'يتم تسليم جميع الطلبات خلال 24 ساعة بعد تأكيد الدفع.', 'All orders are delivered within 24 hours after payment confirmation.'],
          ['هل هناك ضمان؟', 'Is there a warranty?', 'نعم، يتم توفير الضمان حسب نوع المنتج والشروط المذكورة في وصف المنتج.', 'Yes, warranty is provided based on the product type and the conditions listed in the product description.'],
          ['كيف أدفع؟', 'How do I pay?', 'يتم الدفع عبر CliQ، ويجب عليك رفع صورة إثبات الدفع بعد إتمام الدفع.', 'Payment is made via CliQ, and you must upload a payment proof image after completing the payment.'],
          ['هل يمكنني الإلغاء أو استرداد المبلغ؟', 'Can I cancel or get a refund?', 'نظراً لطبيعة المنتجات الرقمية، لا يمكن الإلغاء أو الاسترداد بعد تسليم الطلب.', 'Due to the nature of digital products, cancellations or refunds are not available after order delivery.'],
          ['هل أحتاج لإنشاء حساب؟', 'Do I need to create an account?', 'نعم، إنشاء حساب مطلوب لتتبع الطلبات ورفع إثباتات الدفع والاتصال بالدعم.', 'Yes, creating an account is required to track orders, upload payment proofs, and contact support.'],
          ['هل بياناتي آمنة؟', 'Is my data safe?', 'نعم، بيانات المستخدم محمية، كلمات المرور مشفرة، ولا يتم مشاركة أي معلومات مع أطراف ثالثة.', 'Yes, user data is protected, passwords are encrypted, and no information is shared with third parties.'],
          ['كيف أتواصل مع الدعم؟', 'How do I contact support?', 'يمكن التواصل مع الدعم من خلال نظام تذاكر الدعم في الموقع أو عبر WhatsApp عند التوفر.', 'Support can be contacted through the website\'s support ticket system or via WhatsApp when available.']
        ];
        defaultFAQs.forEach((faq, index) => {
          db.run(`INSERT INTO faqs (question_ar, question_en, answer_ar, answer_en, display_order) VALUES (?, ?, ?, ?, ?)`,
            [faq[0], faq[1], faq[2], faq[3], index + 1]);
        });
      }
    });
  });

  // Newsletter System
  db.run(`CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    is_active INTEGER DEFAULT 1,
    subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at DATETIME
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS newsletter_campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject_ar TEXT NOT NULL,
    subject_en TEXT NOT NULL,
    content_ar TEXT NOT NULL,
    content_en TEXT NOT NULL,
    status TEXT DEFAULT 'draft', -- draft, scheduled, sending, sent
    scheduled_for DATETIME,
    sent_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    addColumnIfNotExists('newsletter_campaigns', 'sent_at', 'DATETIME');
  });

  db.run(`CREATE TABLE IF NOT EXISTS newsletter_send_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_id INTEGER REFERENCES newsletter_campaigns(id),
    subscriber_id INTEGER REFERENCES newsletter_subscribers(id),
    status TEXT, -- success, failed
    error_message TEXT,
    sent_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Chatbot System
  db.run(`CREATE TABLE IF NOT EXISTS chatbot_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    is_enabled INTEGER DEFAULT 1,
    welcome_message_ar TEXT,
    welcome_message_en TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {
    db.get("SELECT COUNT(*) as count FROM chatbot_settings", [], (err, row) => {
      if (!err && row && row.count === 0) {
        db.run(`INSERT INTO chatbot_settings (is_enabled, welcome_message_ar, welcome_message_en) VALUES 
          (1, 'مرحباً! كيف يمكنني مساعدتك اليوم؟', 'Hello! How can I help you today?')`);
      }
    });
  });

  db.run(`CREATE TABLE IF NOT EXISTS chatbot_quick_replies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label_ar TEXT NOT NULL,
    label_en TEXT NOT NULL,
    action_type TEXT DEFAULT 'faq', -- faq, support_ticket
    action_value TEXT,
    display_order INTEGER DEFAULT 0
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS chatbot_faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    keyword_ar TEXT NOT NULL,
    keyword_en TEXT NOT NULL,
    answer_ar TEXT NOT NULL,
    answer_en TEXT NOT NULL,
    is_active INTEGER DEFAULT 1
  )`);

  // Analytics Event Tracking
  db.run(`CREATE TABLE IF NOT EXISTS analytics_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    event_type TEXT NOT NULL, -- product_view, search, filter_use, checkout_start, purchase_complete, newsletter_signup, support_opened
    event_data TEXT, -- JSON data
    ip_address TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
}

// Middleware - ORDER IS CRITICAL
// Static files first
app.use(express.static('public'));

// Body parsing middleware - MUST be before routes
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.json({ limit: '10mb' }));

// Debug middleware for ALL requests (temporary)
app.use((req, res, next) => {
  if (req.path.startsWith('/admin') && req.method === 'POST') {
    console.log(`\n[DEBUG MIDDLEWARE] ${req.method} ${req.path}`);
    console.log(`[DEBUG] Original URL: ${req.originalUrl}`);
    console.log(`[DEBUG] Base URL: ${req.baseUrl}`);
    console.log(`[DEBUG] Body keys:`, Object.keys(req.body || {}));
    console.log(`[DEBUG] Session adminId:`, req.session?.adminId);
    console.log(`[DEBUG] Content-Type:`, req.headers['content-type']);
  }
  next();
});

app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

// EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

// Translation helper with Jordanian-friendly Arabic
const translations = {
  ar: {
    'home': 'الرئيسية', 'products': 'العروض', 'my_orders': 'طلباتي', 'account': 'حسابي',
    'support': 'الدعم', 'about': 'من نحن', 'welcome': 'مرحبا', 'logout': 'تسجيل خروج',
    'login': 'دخول', 'register': 'تسجيل', 'admin_panel': 'لوحة التحكم',
    // Product types - EXACT TERMS (LOCKED)
    'primary': 'تفعيل رئيسي (Primary)',
    'secondary': 'تفعيل ثانوي (Secondary)',
    'full-access': 'تحكّم كامل (Full Access)',
    'premium-access': 'تحكّم كامل (Full Access)',
    'ps-plus': 'اشتراك بلايستيشن بلس',
    'subscription': 'اشتراكات',
    // Additional type variations
    'full access': 'تحكّم كامل (Full Access)',
    'ps plus': 'اشتراك بلايستيشن بلس',
    // Platforms
    'PS4': 'PS4',
    'PS5': 'PS5',
    'Xbox': 'Xbox',
    'PC': 'PC',
    'Other': 'أخرى',
    // Common terms
    'warranty': 'ضمان',
    'fast_delivery': 'تسليم خلال 24 ساعة',
    'add_to_cart': 'أضف للسلة',
    'order_now': 'اطلب الآن',
    'price': 'السعر',
    'type': 'النوع',
    'platform': 'المنصة'
  },
  en: {
    'home': 'Home', 'products': 'Products', 'my_orders': 'My Orders', 'account': 'My Account',
    'support': 'Support', 'about': 'About Us', 'welcome': 'Welcome', 'logout': 'Logout',
    'login': 'Login', 'register': 'Register', 'admin_panel': 'Admin Panel',
    // Product types
    'primary': 'Primary',
    'secondary': 'Secondary',
    'full-access': 'Full Access',
    'premium-access': 'Premium Access',
    'ps-plus': 'PS Plus',
    'subscription': 'Subscription',
    // Platforms
    'PS4': 'PS4',
    'PS5': 'PS5',
    'Xbox': 'Xbox',
    'PC': 'PC',
    'Other': 'Other',
    // Common terms
    'warranty': 'Warranty',
    'fast_delivery': 'Delivery within 24 hours',
    'add_to_cart': 'Add to Cart',
    'order_now': 'Order Now',
    'price': 'Price',
    'type': 'Type',
    'platform': 'Platform'
  }
};

// Helper function to translate account type/activation type
function translateAccountType(type, lang = 'ar') {
  if (!type) return type || '—';

  const translations = {
    'primary': { ar: 'تفعيل رئيسي', en: 'Primary' },
    'secondary': { ar: 'تفعيل ثانوي', en: 'Secondary' },
    'full-access': { ar: 'تحكّم كامل', en: 'Full Access' },
    'ps-plus': { ar: 'اشتراك بلايستيشن بلس', en: 'PlayStation Plus' },
    'subscription': { ar: 'اشتراك', en: 'Subscription' }
  };

  const translation = translations[type.toLowerCase()];
  if (translation) {
    return lang === 'ar' ? translation.ar : translation.en;
  }
  return type;
}

// Helper function to translate order status
function translateOrderStatus(status, lang = 'ar') {
  if (!status) return status || 'New';

  const translations = {
    'New': { ar: 'جديد', en: 'New' },
    '2FA Done': { ar: 'تم التحقق بخطوتين', en: '2FA Done' },
    'Under Processing': { ar: 'قيد التحضير', en: 'Under Processing' },
    'Delivered': { ar: 'تم التسليم', en: 'Delivered' },
    'Closed': { ar: 'مغلق', en: 'Closed' }
  };

  const translation = translations[status];
  if (translation) {
    return lang === 'ar' ? translation.ar : translation.en;
  }
  return status;
}

// Helper function to translate product type/platform (keeps game names in English)
function translateProductField(value, field, lang) {
  if (!value) return value;

  // Never translate game names (FC 26, GTA V, etc) - keep as is
  if (field === 'name' || field === 'name_ar' || field === 'name_en') {
    return value;
  }

  const langKey = lang || 'ar';
  const key = value.toLowerCase().replace(/\s+/g, '-');

  // Check if translation exists
  if (translations[langKey][key]) {
    return translations[langKey][key];
  }

  // Fallback: return original value
  return value;
}

// Global middleware
app.use((req, res, next) => {
  if (!req.session.lang) {
    req.session.lang = 'ar';
  }
  res.locals.user = req.session.user || null;
  res.locals.isAdmin = Boolean(req.session.adminId);
  res.locals.adminRole = req.session.adminRole || null;
  res.locals.lang = req.session.lang;
  res.locals.t = (key) => translations[req.session.lang || 'ar'][key] || key;
  res.locals.translateProduct = (value, field) => translateProductField(value, field, req.session.lang);
  res.locals.translateAccountType = (type) => translateAccountType(type, req.session.lang);
  res.locals.translateOrderStatus = (status) => translateOrderStatus(status, req.session.lang);
  next();
});

// Helper functions
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// OTP Management Functions
const MAX_OTP_ATTEMPTS = 5;
const OTP_EXPIRY_MINUTES = 10;
const OTP_RESEND_COOLDOWN_SECONDS = 60;

// Create OTP request (with hashed code)
function createOTPRequest(userId, email, purpose, callback) {
  const code = generateOTP();
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  bcrypt.hash(code, 10, (err, codeHash) => {
    if (err) {
      return callback(err, null);
    }

    // Clean up old OTPs for this user/email/purpose
    db.run("DELETE FROM otp_requests WHERE email = ? AND purpose = ? AND expires_at < datetime('now')",
      [email, purpose]);

    db.run(`INSERT INTO otp_requests (user_id, email, purpose, code_hash, expires_at, last_sent_at) 
            VALUES (?, ?, ?, ?, ?, datetime('now'))`,
      [userId, email, purpose, codeHash, expiresAt.toISOString()],
      function (err) {
        if (err) {
          return callback(err, null);
        }
        callback(null, { id: this.lastID, code, expiresAt });
      }
    );
  });
}

// Verify OTP
function verifyOTP(email, purpose, code, callback) {
  db.get(`SELECT * FROM otp_requests 
          WHERE email = ? AND purpose = ? AND expires_at > datetime('now') 
          ORDER BY created_at DESC LIMIT 1`,
    [email, purpose],
    (err, otpRequest) => {
      if (err || !otpRequest) {
        return callback(false, 'OTP not found or expired');
      }

      if (otpRequest.attempts >= MAX_OTP_ATTEMPTS) {
        return callback(false, 'Maximum attempts exceeded');
      }

      // Increment attempts
      db.run("UPDATE otp_requests SET attempts = attempts + 1 WHERE id = ?", [otpRequest.id]);

      bcrypt.compare(code, otpRequest.code_hash, (err, match) => {
        if (err || !match) {
          return callback(false, 'Invalid OTP code');
        }

        // Delete used OTP
        db.run("DELETE FROM otp_requests WHERE id = ?", [otpRequest.id]);
        callback(true, null);
      });
    }
  );
}

// Check if can resend OTP (cooldown check)
function canResendOTP(email, purpose, callback) {
  db.get(`SELECT last_sent_at FROM otp_requests 
          WHERE email = ? AND purpose = ? 
          ORDER BY created_at DESC LIMIT 1`,
    [email, purpose],
    (err, otpRequest) => {
      if (err || !otpRequest || !otpRequest.last_sent_at) {
        return callback(true); // No previous OTP, can send
      }

      const lastSent = new Date(otpRequest.last_sent_at);
      const now = new Date();
      const secondsSince = (now - lastSent) / 1000;

      callback(secondsSince >= OTP_RESEND_COOLDOWN_SECONDS);
    }
  );
}

// Build email footer with premium support links
function buildEmailFooter(lang = 'ar') {
  const isAr = lang === 'ar';
  return `
    <!-- Footer -->
    <tr>
      <td style="padding: 0;">
        <!-- Gradient divider -->
        <div style="height: 2px; background: linear-gradient(90deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4); opacity: 0.5;"></div>
      </td>
    </tr>
    <tr>
      <td style="padding: 32px 40px; background-color: #080d17;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" style="padding-bottom: 20px;">
              <p style="margin: 0 0 14px 0; color: #06b6d4; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px;">
                ${isAr ? 'تواصل معنا' : 'STAY CONNECTED'}
              </p>
              <div style="display: inline-block;">
                <a href="https://www.instagram.com/GamingZoneJo/" style="display: inline-block; margin: 0 4px; color: #94a3b8; text-decoration: none; font-size: 11px; font-weight: 600; padding: 8px 18px; background: rgba(6, 182, 212, 0.06); border-radius: 20px; border: 1px solid rgba(6, 182, 212, 0.12);">Instagram</a>
                <a href="mailto:support@gamingzone.com" style="display: inline-block; margin: 0 4px; color: #94a3b8; text-decoration: none; font-size: 11px; font-weight: 600; padding: 8px 18px; background: rgba(6, 182, 212, 0.06); border-radius: 20px; border: 1px solid rgba(6, 182, 212, 0.12);">Email</a>
                <a href="https://wa.me/962791785964" style="display: inline-block; margin: 0 4px; color: #94a3b8; text-decoration: none; font-size: 11px; font-weight: 600; padding: 8px 18px; background: rgba(6, 182, 212, 0.06); border-radius: 20px; border: 1px solid rgba(6, 182, 212, 0.12);">WhatsApp</a>
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="border-top: 1px solid rgba(255,255,255,0.04); padding-top: 20px;">
              <p style="margin: 0 0 6px 0; color: #475569; font-size: 10px; line-height: 1.6;">
                ${isAr ? 'هذه رسالة آلية، يرجى عدم الرد مباشرة.' : 'Automated system message. Please do not reply directly.'}
              </p>
              <p style="margin: 0; color: #334155; font-size: 9px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;">
                &copy; ${new Date().getFullYear()} Gaming Zone &middot; All Rights Reserved
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

// Build ultra-premium email template wrapper (header + footer)
function buildEmailTemplate(title, content, lang = 'ar') {
  const isAr = lang === 'ar';
  // Inline SVG "GZ" logo as base64 data URI for email compatibility
  const gzLogoSvg = `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><rect width="120" height="120" rx="24" fill="#0f172a"/><rect x="2" y="2" width="116" height="116" rx="22" fill="none" stroke="url(#g)" stroke-width="2" opacity="0.4"/><text x="60" y="78" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="52" fill="url(#g)">GZ</text></svg>`).toString('base64')}`;
  return `
<!DOCTYPE html>
<html dir="${isAr ? 'rtl' : 'ltr'}" lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - Gaming Zone</title>
  <style>
    body { margin: 0; padding: 0; background-color: #050a14; font-family: -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; }
    table { border-collapse: collapse; }
    a { color: #06b6d4; text-decoration: none; }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #050a14;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #050a14; padding: 40px 0;">
    <tr>
      <td align="center">
        <!-- Main Container -->
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #0f172a; border-radius: 16px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(6, 182, 212, 0.08); max-width: 100%; margin: 0 20px;">
          
          <!-- Top Accent Bar -->
          <tr>
            <td style="padding: 0; height: 3px; background: linear-gradient(90deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4);"></td>
          </tr>

          <!-- Header with GZ Logo -->
          <tr>
            <td style="padding: 40px 40px 30px; text-align: center;">
              <!-- GZ Icon -->
              <div style="display: inline-block; margin-bottom: 16px;">
                <img src="${gzLogoSvg}" alt="GZ" width="64" height="64" style="display: block; border-radius: 16px;" />
              </div>
              <h1 style="margin: 0 0 6px 0; font-size: 22px; font-weight: 800; letter-spacing: 1px; color: #ffffff;">
                GAMING ZONE
              </h1>
              <div style="margin: 12px auto 0; height: 1px; width: 60px; background: linear-gradient(90deg, transparent, #06b6d4, transparent);"></div>
              <p style="margin: 14px 0 0; color: #06b6d4; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 2.5px;">
                ${title}
              </p>
            </td>
          </tr>

          <!-- Dynamic Content -->
          ${content}

          <!-- Footer -->
          ${buildEmailFooter(lang)}
          
        </table>
        
        <!-- Bottom Branding -->
        <table width="600" cellpadding="0" cellspacing="0" style="margin-top: 24px; max-width: 100%;">
          <tr>
            <td align="center">
              <p style="margin: 0; color: #1e293b; font-size: 10px; letter-spacing: 2px; text-transform: uppercase;">GAMING ZONE — ${isAr ? 'ارفع مستوى لعبتك' : 'LEVEL UP YOUR GAME'}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

// Build order confirmation email (to customer)
function buildOrderConfirmationEmailHtml(orderNumber, productName, platform, type, quantity, total, discountCode, discountAmount, lang = 'ar') {
  const isAr = lang === 'ar';
  const align = isAr ? 'right' : 'left';
  const content = `
    <tr>
      <td style="padding: 40px;">
        <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 22px; font-weight: 700; text-align: ${align};">
          ${isAr ? '🎉 شكراً لك على طلبك!' : '🎉 Thank You for Your Order!'}
        </h2>
        <p style="margin: 0 0 30px 0; color: #94a3b8; font-size: 14px; line-height: 1.7; text-align: ${align};">
          ${isAr ? 'تم استلام طلبك بنجاح. يرجى إتمام الدفع ورفع إثبات الدفع.' : 'Your order has been received. Please complete payment and upload proof.'}
        </p>
        <div style="background: linear-gradient(135deg, #161b22 0%, #0d1117 100%); border-radius: 16px; padding: 28px; border: 1px solid rgba(245, 158, 11, 0.12); margin-bottom: 24px;">
          <div style="margin-bottom: 24px; padding-bottom: 18px; border-bottom: 1px solid rgba(255,255,255,0.05);">
            <span style="display: inline-block; padding: 6px 14px; border-radius: 8px; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.2); color: #f59e0b; font-size: 12px; font-weight: 700; letter-spacing: 1px;">
              ${isAr ? 'طلب' : 'ORDER'} ${orderNumber}
            </span>
          </div>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'المنتج' : 'Product'}</td>
              <td style="padding: 8px 0; color: #e2e8f0; font-size: 13px; font-weight: 600; text-align: ${isAr ? 'left' : 'right'};">${productName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'المنصة' : 'Platform'}</td>
              <td style="padding: 8px 0; color: #e2e8f0; font-size: 13px; font-weight: 600; text-align: ${isAr ? 'left' : 'right'};">${platform}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'النوع' : 'Type'}</td>
              <td style="padding: 8px 0; color: #e2e8f0; font-size: 13px; font-weight: 600; text-align: ${isAr ? 'left' : 'right'};">${translateAccountType(type, lang)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'الكمية' : 'Quantity'}</td>
              <td style="padding: 8px 0; color: #e2e8f0; font-size: 13px; font-weight: 600; text-align: ${isAr ? 'left' : 'right'};">${quantity}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding-top: 18px; border-top: 1px dashed rgba(255,255,255,0.08);">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding: 6px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'سعر الوحدة' : 'Unit Price'}</td>
                <td style="padding: 6px 0; color: #e2e8f0; font-size: 13px; text-align: ${isAr ? 'left' : 'right'};">${(total / quantity).toFixed(2)} JD</td>
              </tr>
              ${discountCode && discountAmount > 0 ? `<tr>
                <td style="padding: 6px 0; color: #10b981; font-size: 13px; text-align: ${align};">🏷️ ${isAr ? 'الخصم' : 'Discount'}</td>
                <td style="padding: 6px 0; color: #10b981; font-size: 13px; text-align: ${isAr ? 'left' : 'right'};">-${discountAmount.toFixed(2)} JD</td>
              </tr>` : ''}
            </table>
            <div style="margin-top: 14px; padding: 16px; background: rgba(245, 158, 11, 0.06); border-radius: 10px; border: 1px solid rgba(245, 158, 11, 0.1);">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="color: #f59e0b; font-size: 16px; font-weight: 700; text-align: ${align};">${isAr ? 'الإجمالي' : 'Total'}</td>
                  <td style="color: #f59e0b; font-size: 20px; font-weight: 800; text-align: ${isAr ? 'left' : 'right'};">${(total - (discountAmount || 0)).toFixed(2)} JD</td>
                </tr>
              </table>
            </div>
          </div>
        </div>
        <p style="margin: 0; color: #64748b; font-size: 12px; text-align: ${align}; line-height: 1.6;">
          ${isAr ? '📧 سيتم إرسال تفاصيل الحساب إلى بريدك الإلكتروني بعد تأكيد الدفع.' : '📧 Account details will be sent to your email after payment confirmation.'}
        </p>
      </td>
    </tr>
  `;
  return buildEmailTemplate(isAr ? 'تأكيد الطلب' : 'Order Confirmation', content, lang);
}

// Build account details email (to customer)
// Per-order security notice: enabled (boolean) and custom text (string or null)
function buildAccountDetailsEmailHtml(orderNumber, productName, email, password, notes, securityNoticeEnabled, securityNoticeCustom, lang = 'ar') {
  const isAr = lang === 'ar';
  const align = isAr ? 'right' : 'left';

  let securityText = null;
  if (securityNoticeEnabled) {
    if (securityNoticeCustom && securityNoticeCustom.trim() !== '') {
      securityText = securityNoticeCustom.trim();
    } else {
      securityText = isAr
        ? 'تنبيه أمني: يرجى تغيير كلمة المرور فوراً بعد تسجيل الدخول. لا تشارك هذه المعلومات مع أي شخص.'
        : 'Security Notice: Please change the password immediately after login. Do not share this information with anyone.';
    }
  }

  const content = `
    <tr>
      <td style="padding: 40px;">
        <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 20px; font-weight: 800; text-align: ${align};">
          ${isAr ? 'تفاصيل الحساب' : 'Account Details'}
        </h2>
        <p style="margin: 0 0 28px 0; color: #94a3b8; font-size: 14px; line-height: 1.7; text-align: ${align};">
          ${isAr ? 'تم تسليم طلبك! يرجى الاطلاع على تفاصيل الحساب أدناه.' : 'Your order has been delivered! Please find your account details below.'}
        </p>

        <!-- Order Info -->
        <div style="background: rgba(6, 182, 212, 0.04); border-radius: 12px; padding: 24px; border: 1px solid rgba(6, 182, 212, 0.12); margin-bottom: 20px;">
          <div style="margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px solid rgba(255,255,255,0.06);">
            <span style="display: inline-block; padding: 5px 12px; border-radius: 6px; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); color: #10b981; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;">
              ${isAr ? 'تم التسليم' : 'DELIVERED'}
            </span>
          </div>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding: 5px 0; color: #64748b; font-size: 12px; text-align: ${align}; font-weight: 600;">${isAr ? 'رقم الطلب' : 'Order'}</td>
              <td style="padding: 5px 0; color: #e2e8f0; font-size: 12px; font-weight: 700; text-align: ${isAr ? 'left' : 'right'}; font-family: 'Courier New', monospace;">${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; color: #64748b; font-size: 12px; text-align: ${align}; font-weight: 600;">${isAr ? 'المنتج' : 'Product'}</td>
              <td style="padding: 5px 0; color: #e2e8f0; font-size: 12px; font-weight: 700; text-align: ${isAr ? 'left' : 'right'};">${productName}</td>
            </tr>
          </table>
        </div>

        <!-- Credentials Card -->
        <div style="background: rgba(6, 182, 212, 0.03); border-radius: 12px; padding: 24px; border: 1px solid rgba(6, 182, 212, 0.15); margin-bottom: 20px;">
          <h3 style="margin: 0 0 18px 0; color: #06b6d4; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 2px; text-align: ${align};">
            ${isAr ? 'معلومات تسجيل الدخول' : 'LOGIN CREDENTIALS'}
          </h3>

          <!-- Email -->
          <div style="margin-bottom: 14px;">
            <p style="margin: 0 0 6px 0; color: #64748b; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; text-align: ${align};">
              ${isAr ? 'البريد الإلكتروني' : 'Email'}
            </p>
            <div style="background: #0a0f1a; border: 1px solid rgba(6, 182, 212, 0.08); border-radius: 8px; padding: 12px 16px;">
              <span style="font-family: 'Courier New', monospace; font-size: 14px; color: #06b6d4; letter-spacing: 0.5px;">${email}</span>
            </div>
          </div>

          <!-- Password -->
          <div>
            <p style="margin: 0 0 6px 0; color: #64748b; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; text-align: ${align};">
              ${isAr ? 'كلمة المرور' : 'Password'}
            </p>
            <div style="background: #0a0f1a; border: 1px solid rgba(6, 182, 212, 0.08); border-radius: 8px; padding: 12px 16px;">
              <span style="font-family: 'Courier New', monospace; font-size: 14px; color: #06b6d4; letter-spacing: 0.5px;">${password}</span>
            </div>
          </div>
        </div>

        ${notes && notes.trim() !== '' ? `
        <!-- Notes -->
        <div style="background: rgba(16, 185, 129, 0.04); border-radius: 10px; padding: 18px; margin-bottom: 20px; border-left: 3px solid #10b981;">
          <h4 style="margin: 0 0 8px 0; color: #10b981; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; text-align: ${align};">
            ${isAr ? 'تعليمات إضافية' : 'ADDITIONAL NOTES'}
          </h4>
          <p style="margin: 0; color: #94a3b8; font-size: 13px; line-height: 1.7; text-align: ${align}; white-space: pre-wrap;">${notes}</p>
        </div>
        ` : ''}

        ${securityText ? `
        <!-- Security Notice -->
        <div style="background: rgba(245, 158, 11, 0.04); border-radius: 10px; padding: 16px; border: 1px solid rgba(245, 158, 11, 0.12);">
          <p style="margin: 0; color: #f59e0b; font-size: 11px; font-weight: 600; text-align: ${align}; line-height: 1.6;">
            ${securityText}
          </p>
        </div>
        ` : ''}
      </td>
    </tr>
  `;
  return buildEmailTemplate(isAr ? 'تفاصيل الحساب' : 'Account Details', content, lang);
}

// Build order status update email (to customer)
function buildOrderStatusUpdateEmailHtml(orderNumber, productName, oldStatus, newStatus, customMessage, lang = 'ar') {
  const isAr = lang === 'ar';
  const align = isAr ? 'right' : 'left';

  const statusMessages = {
    'New': { ar: 'تم إنشاء طلبك وهو قيد المعالجة.', en: 'Your order has been created and is being processed.' },
    '2FA Done': { ar: 'تم إكمال التحقق بخطوتين. سيتم تسليم طلبك قريباً.', en: 'Two-factor authentication completed. Your order will be delivered soon.' },
    'Under Processing': { ar: 'طلبك قيد التحضير والمعالجة.', en: 'Your order is under processing.' },
    'Delivered': { ar: 'تم تسليم طلبك! يرجى التحقق من بريدك الإلكتروني للحصول على تفاصيل الحساب.', en: 'Your order has been delivered! Please check your email for account details.' },
    'Closed': { ar: 'تم إغلاق طلبك.', en: 'Your order has been closed.' }
  };

  const defaultMessage = statusMessages[newStatus]?.[isAr ? 'ar' : 'en'] || (isAr ? 'تم تحديث حالة طلبك.' : 'Your order status has been updated.');
  const messageToShow = customMessage || defaultMessage;

  const statusLabels = {
    'New': { ar: 'جديد', en: 'New' },
    '2FA Done': { ar: 'تم التحقق', en: '2FA Done' },
    'Under Processing': { ar: 'قيد التحضير', en: 'Processing' },
    'Delivered': { ar: 'تم التسليم', en: 'Delivered' },
    'Closed': { ar: 'مغلق', en: 'Closed' }
  };

  const statusColors = {
    'New': '#06b6d4',
    '2FA Done': '#8b5cf6',
    'Under Processing': '#f59e0b',
    'Delivered': '#10b981',
    'Closed': '#64748b'
  };

  const oldStatusLabel = statusLabels[oldStatus]?.[isAr ? 'ar' : 'en'] || oldStatus;
  const newStatusLabel = statusLabels[newStatus]?.[isAr ? 'ar' : 'en'] || newStatus;
  const newColor = statusColors[newStatus] || '#f59e0b';

  const content = `
    <tr>
      <td style="padding: 40px;">
        <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 22px; font-weight: 700; text-align: ${align};">
          ${isAr ? '📦 تحديث حالة الطلب' : '📦 Order Status Update'}
        </h2>
        <p style="margin: 0 0 30px 0; color: #94a3b8; font-size: 14px; line-height: 1.7; text-align: ${align};">
          ${isAr ? 'تم تحديث حالة طلبك.' : 'Your order status has been updated.'}
        </p>

        <div style="background: linear-gradient(135deg, #161b22 0%, #0d1117 100%); border-radius: 16px; padding: 28px; border: 1px solid rgba(255,255,255,0.06);">
          <!-- Order Info -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'رقم الطلب' : 'Order'}</td>
              <td style="padding: 6px 0; color: #e2e8f0; font-size: 13px; font-weight: 600; text-align: ${isAr ? 'left' : 'right'};">${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-size: 13px; text-align: ${align};">${isAr ? 'المنتج' : 'Product'}</td>
              <td style="padding: 6px 0; color: #e2e8f0; font-size: 13px; font-weight: 600; text-align: ${isAr ? 'left' : 'right'};">${productName}</td>
            </tr>
          </table>

          <!-- Status Timeline -->
          <div style="padding: 20px; background: rgba(0,0,0,0.3); border-radius: 12px; margin-bottom: 20px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="text-align: center; padding: 8px;">
                  <span style="display: inline-block; padding: 5px 12px; border-radius: 6px; background: rgba(100,116,139,0.1); border: 1px solid rgba(100,116,139,0.2); color: #64748b; font-size: 11px; font-weight: 600; text-decoration: line-through;">${oldStatusLabel}</span>
                </td>
                <td style="text-align: center; width: 60px; color: #475569; font-size: 18px;">→</td>
                <td style="text-align: center; padding: 8px;">
                  <span style="display: inline-block; padding: 5px 12px; border-radius: 6px; background: rgba(${newColor === '#10b981' ? '16,185,129' : newColor === '#f59e0b' ? '245,158,11' : newColor === '#8b5cf6' ? '139,92,246' : newColor === '#06b6d4' ? '6,182,212' : '100,116,139'},0.12); border: 1px solid rgba(${newColor === '#10b981' ? '16,185,129' : newColor === '#f59e0b' ? '245,158,11' : newColor === '#8b5cf6' ? '139,92,246' : newColor === '#06b6d4' ? '6,182,212' : '100,116,139'},0.3); color: ${newColor}; font-size: 12px; font-weight: 700;">${newStatusLabel}</span>
                </td>
              </tr>
            </table>
          </div>

          <!-- Message -->
          <div style="padding: 18px; background: rgba(255,255,255,0.02); border-radius: 10px; border-left: 3px solid ${newColor};">
            <p style="margin: 0; color: #cbd5e1; font-size: 14px; line-height: 1.7; text-align: ${align}; white-space: pre-wrap;">${messageToShow}</p>
          </div>
        </div>

        <p style="margin: 20px 0 0 0; color: #475569; font-size: 11px; text-align: ${align};">
          ${isAr ? 'تاريخ التحديث:' : 'Updated:'} ${new Date().toLocaleString(isAr ? 'ar-JO' : 'en-US')}
        </p>
      </td>
    </tr>
  `;
  return buildEmailTemplate(isAr ? 'تحديث حالة الطلب' : 'Order Status Update', content, lang);
}

// Build ticket reply email HTML template
function buildTicketReplyEmailHtml(ticketSubject, replyMessage, lang = 'ar', isAdminNotification = false) {
  const isAr = lang === 'ar';
  const align = isAr ? 'right' : 'left';
  const title = isAdminNotification
    ? (isAr ? 'رد جديد على تذكرة' : 'New Reply to Ticket')
    : (isAr ? 'رد على تذكرتك' : 'Reply to Your Ticket');

  const content = `
    <tr>
      <td style="padding: 40px;">
        <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 22px; font-weight: 700; text-align: ${align};">
          💬 ${title}
        </h2>
        <p style="margin: 0 0 8px 0; color: #94a3b8; font-size: 12px; text-align: ${align};">
          ${isAr ? 'الموضوع:' : 'Subject:'} <strong style="color: #e2e8f0;">${ticketSubject}</strong>
        </p>
        <div style="margin-top: 24px; background: linear-gradient(135deg, #161b22 0%, #0d1117 100%); border-radius: 14px; padding: 24px; border-left: 4px solid #f59e0b;">
          <p style="margin: 0; color: #cbd5e1; font-size: 14px; line-height: 1.8; text-align: ${align}; white-space: pre-wrap;">${replyMessage}</p>
        </div>
        <p style="margin: 24px 0 0 0; color: #64748b; font-size: 12px; text-align: ${align};">
          ${isAr ? 'يمكنك الرد على التذكرة من صفحة الدعم.' : 'You can reply to this ticket from the Support page.'}
        </p>
      </td>
    </tr>
  `;
  return buildEmailTemplate(title, content, lang);
}

// Build OTP email HTML template (using premium wrapper) 
function buildOtpEmailHtml(purpose, code, lang = 'ar') {
  const isAr = lang === 'ar';
  const align = isAr ? 'right' : 'left';

  const purposes = {
    verify_signup: { ar: { title: 'رمز التحقق الخاص بك', subtitle: 'هذا الرمز صالح لمدة 10 دقائق' }, en: { title: 'Your Verification Code', subtitle: 'This code is valid for 10 minutes' } },
    reset_password: { ar: { title: 'رمز إعادة تعيين كلمة المرور', subtitle: 'هذا الرمز صالح لمدة 10 دقائق' }, en: { title: 'Password Reset Code', subtitle: 'This code is valid for 10 minutes' } },
    change_email: { ar: { title: 'رمز تغيير البريد الإلكتروني', subtitle: 'هذا الرمز صالح لمدة 10 دقائق' }, en: { title: 'Email Change Code', subtitle: 'This code is valid for 10 minutes' } },
    change_password: { ar: { title: 'رمز تغيير كلمة المرور', subtitle: 'هذا الرمز صالح لمدة 10 دقائق' }, en: { title: 'Password Change Code', subtitle: 'This code is valid for 10 minutes' } }
  };

  const purposeData = purposes[purpose]?.[isAr ? 'ar' : 'en'] || purposes.verify_signup[isAr ? 'ar' : 'en'];

  // Create digit-separated display
  const digits = String(code).split('').map(d =>
    `<span style="display: inline-block; width: 48px; height: 58px; line-height: 58px; text-align: center; font-size: 28px; font-weight: 800; color: #fff; font-family: 'Courier New', monospace; background: linear-gradient(135deg, rgba(245,158,11,0.08), rgba(6,182,212,0.05)); border: 1px solid rgba(245,158,11,0.15); border-radius: 12px; margin: 0 3px;">${d}</span>`
  ).join('');

  const content = `
    <tr>
      <td style="padding: 40px;">
        <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 22px; font-weight: 700; text-align: ${align};">
          🔢 ${purposeData.title}
        </h2>
        <p style="margin: 0 0 35px 0; color: #94a3b8; font-size: 14px; line-height: 1.6; text-align: ${align};">
          ${purposeData.subtitle}
        </p>
        
        <!-- OTP Code Display -->
        <div style="text-align: center; margin: 30px 0; padding: 30px 0;">
          ${digits}
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.04);">
          <p style="margin: 0 0 8px 0; color: #475569; font-size: 11px; text-align: ${align};">
            ${isAr ? 'إذا لم تطلب هذا الرمز، يرجى تجاهل هذه الرسالة.' : "If you didn't request this code, please ignore this message."}
          </p>
        </div>
      </td>
    </tr>
    `;

  return buildEmailTemplate(purposeData.title, content, lang);
}


// Email sending helper - safe, non-fatal, never crashes the app
async function sendEmail(to, subject, text, html, attachments = []) {
  // Check if transporter exists (credentials provided)
  if (!transporter) {
    console.log('⚠️  Email skipped (SMTP not configured):', to);
    return false; // Return false but don't break flow
  }

  console.log('📧 Attempting to send email to:', to);
  console.log('   Subject:', subject);

  try {
    const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER || 'Gaming Zone <noreply@GamingZone.local>';

    console.log('   [DEBUG] From:', fromEmail);
    console.log('   [DEBUG] Starting sendMail...');

    const info = await transporter.sendMail({
      from: fromEmail,
      to: to,
      subject: subject,
      text: text,
      html: html,
      attachments: attachments
    });

    console.log('✅ Email sent successfully to', to);
    console.log('   [DEBUG] MessageID:', info.messageId);
    console.log('   [DEBUG] Accepted:', info.accepted);
    console.log('   [DEBUG] Rejected:', info.rejected);
    console.log('   [DEBUG] Response:', info.response);
    return true;
  } catch (error) {
    // Log warning but never throw - app must continue
    console.warn('⚠️  Email failed (app continues):', error.message);
    console.warn('   Recipient:', to);

    // Detailed error logging for debugging
    if (error.message.includes('timeout') || error.code === 'ETIMEDOUT') {
      console.warn('   [DEBUG] Error type: Timeout');
      console.warn('   [DEBUG] Cause: Network slow or SMTP server not responding');
      console.warn('   [DEBUG] Action: Email will be retried on next trigger');
    } else if (error.message.includes('535') || error.message.includes('BadCredentials') || error.message.includes('Authentication failed')) {
      console.warn('   [DEBUG] Error type: Authentication failed');
      console.warn('   [DEBUG] Cause: Wrong SMTP_USER or SMTP_PASS');
      console.warn('   [DEBUG] Action: Check .env credentials');
    } else if (error.message.includes('Connection closed') || error.code === 'ECONNRESET') {
      console.warn('   [DEBUG] Error type: Connection closed');
      console.warn('   [DEBUG] Cause: Network issue or wrong credentials');
      console.warn('   [DEBUG] Action: Email will be retried on next trigger');
    } else if (error.code === 'ECONNREFUSED') {
      console.warn('   [DEBUG] Error type: Connection refused');
      console.warn('   [DEBUG] Cause: SMTP_HOST or SMTP_PORT incorrect, or firewall blocking');
      console.warn('   [DEBUG] Action: Check .env SMTP_HOST and SMTP_PORT');
    } else {
      console.warn('   [DEBUG] Error code:', error.code || 'N/A');
      console.warn('   [DEBUG] Error message:', error.message);
    }

    // DO NOT disable email - allow retries
    console.warn('   Action completed successfully. Email will be retried on next trigger.');

    return false; // Return false but don't throw
  }
}

// Send order notification email to admin
async function sendOrderNotificationEmail(userId, orderIds, cartItems, total, notes, discountCode) {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_NOTIFY_EMAIL || 'support@gamingzone.com';

  // Get user details
  db.get("SELECT name, email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      console.warn('⚠️  Could not fetch user details for order notification email');
      return;
    }

    const lang = 'ar'; // Admin email in Arabic primary
    const isAr = true;

    // Build items list
    let itemsHtml = '';
    let itemsText = '';
    cartItems.forEach((item, index) => {
      const itemName = item.name_ar || item.name_en || 'Product';
      const unitPrice = item.price_jd || 0;
      const itemQuantity = item.quantity || 1;
      const itemTotal = (unitPrice * itemQuantity).toFixed(2);
      const itemType = item.type || '—';
      const itemPlatform = item.platform || '—';
      itemsHtml += `
    < tr >
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #b0c4d4;">${index + 1}</td>
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #b0c4d4;">${itemName}</td>
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #b0c4d4;">${itemPlatform}</td>
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #b0c4d4;">${itemType}</td>
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #b0c4d4;">${itemQuantity}</td>
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #b0c4d4;">${unitPrice.toFixed(2)} JD</td>
          <td style="padding: 10px; border-bottom: 1px solid #2bcaff; color: #2bcaff; font-weight: bold;">${itemTotal} JD</td>
        </tr >
    `;
      itemsText += `${index + 1}. ${itemName} (${itemPlatform}, ${itemType}) - Qty: ${itemQuantity} - Unit: ${unitPrice.toFixed(2)} JD - Total: ${itemTotal} JD\n`;
    });

    const orderNumbers = orderIds.map(id => `#${id} `).join(', ');
    const subject = `طلب جديد - New Order ${orderNumbers} `;

    const content = `
    < tr >
    <td style="padding: 40px 30px;">
      <h2 style="margin: 0 0 20px 0; color: #2bcaff; font-size: 24px; text-align: right;">تفاصيل الطلب / Order Details</h2>

      <div style="background-color: #222f38; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
        <p style="margin: 0 0 10px 0; color: #b0c4d4; text-align: right;"><strong style="color: #2bcaff;">رقم الطلب / Order Numbers:</strong> ${orderNumbers}</p>
        <p style="margin: 0 0 10px 0; color: #b0c4d4; text-align: right;"><strong style="color: #2bcaff;">العميل / Customer:</strong> ${user.name} (${user.email})</p>
        ${notes ? `<p style="margin: 0 0 10px 0; color: #b0c4d4; text-align: right;"><strong style="color: #2bcaff;">ملاحظات / Notes:</strong> ${notes}</p>` : ''}
        ${discountCode ? `<p style="margin: 0 0 10px 0; color: #b0c4d4; text-align: right;"><strong style="color: #2bcaff;">كود الخصم / Discount Code:</strong> ${discountCode}</p>` : ''}
        <p style="margin: 10px 0 0 0; color: #2bcaff; font-size: 20px; font-weight: bold; text-align: right;"><strong>المبلغ الإجمالي / Total Amount:</strong> ${total.toFixed(2)} JD</p>
      </div>

      <h3 style="margin: 20px 0 10px 0; color: #2bcaff; font-size: 18px; text-align: right;">المنتجات المطلوبة / Ordered Items:</h3>
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #222f38; border-radius: 8px; overflow: hidden;">
        <tr style="background-color: #2bcaff;">
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">#</th>
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">المنتج / Product</th>
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">المنصة / Platform</th>
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">النوع / Type</th>
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">الكمية / Qty</th>
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">سعر الوحدة / Unit Price</th>
          <th style="padding: 12px; text-align: right; color: #1a2529; font-weight: bold;">المجموع / Total</th>
        </tr>
        ${itemsHtml}
      </table>
    </td>
    </tr >
    `;

    const emailHtml = buildEmailTemplate('طلب جديد - New Order', content, 'ar');

    const emailText = `طلب جديد - New Order ${orderNumbers} \n\nالعميل / Customer: ${user.name} (${user.email}) \nالمبلغ الإجمالي / Total: ${total.toFixed(2)} JD\n\nالمنتجات / Items: \n${itemsText}${notes ? `\nملاحظات / Notes: ${notes}` : ''}${discountCode ? `\nكود الخصم / Discount Code: ${discountCode}` : ''} `;

    sendEmail(adminEmail, subject, emailText, emailHtml).then((sent) => {
      if (sent) {
        console.log('✅ Order notification email sent to admin');
      } else {
        console.log('⚠️  Order notification email not sent (SMTP issue), but order was created successfully');
      }
    });
  });
}

// Middleware functions
function requireUser(req, res, next) {
  if (req.session.user) {
    db.get("SELECT id, is_banned, is_deleted FROM users WHERE id = ?", [req.session.user.id], (err, user) => {
      if (err || !user) {
        req.session.returnTo = req.originalUrl || req.url;
        // Check if this is a JSON/AJAX request
        const isJsonRequest = req.headers.accept && req.headers.accept.includes('application/json') ||
          req.headers['content-type'] && req.headers['content-type'].includes('application/json') ||
          req.xhr;
        if (isJsonRequest) {
          return res.status(401).json({ success: false, error: 'Unauthorized' });
        }
        return res.redirect('/login');
      }
      if (user.is_banned || user.is_deleted) {
        req.session.user = null;
        req.session.destroy(() => {
          const lang = req.session?.lang || 'ar';
          const error = lang === 'ar'
            ? 'تم حظر حسابك أو حذفه. يرجى الاتصال بالدعم.'
            : 'Your account has been banned or deleted. Please contact support.';
          return res.redirect(`/ login ? error = ${encodeURIComponent(error)} `);
        });
        return;
      }
      next();
    });
  } else {
    req.session.returnTo = req.originalUrl || req.url;
    // Check if this is a JSON/AJAX request OR an API-like endpoint
    const isJsonRequest = req.headers.accept && req.headers.accept.includes('application/json') ||
      req.headers['content-type'] && req.headers['content-type'].includes('application/json') ||
      req.xhr ||
      req.path.includes('/cart/data') ||
      req.path.endsWith('/data') ||
      req.path.includes('/api/');

    if (isJsonRequest) {
      // Don't save returnTo for API requests
      if (req.session.returnTo && (req.session.returnTo.includes('/cart/data') || req.session.returnTo.endsWith('/data'))) {
        delete req.session.returnTo;
      }
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    res.redirect('/login');
  }
}

function requireAdmin(req, res, next) {
  if (req.session.adminId) {
    db.get("SELECT role, is_active FROM admin_users WHERE id = ?", [req.session.adminId], (err, admin) => {
      if (err || !admin || !admin.is_active) {
        req.session.adminId = null;
        // For POST requests, redirect to login (browser will follow redirect)
        if (req.method === 'POST') {
          return res.redirect('/admin/login');
        }
        return res.redirect('/admin/login');
      }
      req.session.adminRole = admin.role;
      res.locals.adminRole = admin.role;
      next();
    });
  } else {
    // For POST requests, redirect to login (browser will follow redirect)
    if (req.method === 'POST') {
      return res.redirect('/admin/login');
    }
    res.redirect('/admin/login');
  }
}

function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.session.adminId) {
      // Check if it's an API request (JSON expected)
      if (req.headers.accept && req.headers.accept.includes('application/json') ||
        req.headers['content-type'] && req.headers['content-type'].includes('application/json')) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      return res.redirect('/admin/login');
    }
    db.get(`SELECT ${permission} FROM admin_permissions WHERE role = ? `,
      [req.session.adminRole || 'support'],
      (err, perm) => {
        if (err || !perm || !perm[permission]) {
          // Check if it's an API request (JSON expected)
          if (req.headers.accept && req.headers.accept.includes('application/json') ||
            req.headers['content-type'] && req.headers['content-type'].includes('application/json')) {
            return res.status(403).json({ error: 'Access denied' });
          }
          return res.status(403).send('Access denied');
        }
        next();
      }
    );
  };
}

// Helper function to check permission synchronously (for inline checks)
function hasPermission(req, permission, callback) {
  if (!req.session.adminId) {
    console.log('[PERMISSION] No adminId in session');
    return callback(false);
  }
  const role = req.session.adminRole || 'support';
  console.log('[PERMISSION] Checking permission:', permission, 'for role:', role);
  db.get(`SELECT ${permission} FROM admin_permissions WHERE role = ? `,
    [role],
    (err, perm) => {
      if (err) {
        console.error('[PERMISSION] Error checking permission:', err);
        return callback(false);
      }
      if (!perm) {
        console.log('[PERMISSION] No permission record found for role:', role);
        return callback(false);
      }
      const hasPerm = perm[permission] === 1;
      console.log('[PERMISSION] Result:', hasPerm, 'for', permission, 'role:', role, 'value:', perm[permission]);
      callback(hasPerm);
    }
  );
}

// Mount admin route modules - MUST be after session middleware and requireAdmin/requirePermission
app.use('/admin/slideshow', slideshowRoutes(db, requireAdmin, requirePermission, upload));
app.use('/admin/payment-methods', paymentMethodsRoutes(db, requireAdmin, requirePermission));
app.use('/admin/topup-methods', topupMethodsRoutes(db, requireAdmin, requirePermission));
app.use('/admin/policies', policiesRoutes(db, requireAdmin, requirePermission));
app.use('/admin/newsletter', newsletterRoutes(db, requireAdmin, requirePermission, sendEmail, BASE_URL));

app.use((req, res, next) => {
  db.all("SELECT * FROM policies WHERE active = 1 ORDER BY id ASC", [], (err, policies) => {
    if (err) {
      console.error('Error loading policies for footer:', err);
      res.locals.policies = [];
    } else {
      res.locals.policies = policies || [];
    }
    next();
  });
});

// Routes - Language toggle
app.get('/lang/:code', (req, res) => {
  const code = req.params.code;
  if (code === 'ar' || code === 'en') {
    req.session.lang = code;
  }
  res.redirect(req.get('Referer') || '/');
});

// Routes - Customer
app.get('/', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'Gaming Zone | الرئيسية' : 'Gaming Zone | Home';

  // Helper function to calculate avgRating for products
  function calculateProductRatings(products, callback) {
    if (!products || products.length === 0) {
      return callback(products);
    }
    const productIds = products.map(p => p.id);
    const placeholders = productIds.map(() => '?').join(',');
    db.all(`SELECT r.*, u.name as user_name FROM reviews r 
            JOIN users u ON r.user_id = u.id 
            WHERE r.product_id IN(${placeholders}) ORDER BY r.created_at DESC`,
      productIds,
      (err, reviews) => {
        if (!err && reviews) {
          const reviewsByProduct = {};
          reviews.forEach(review => {
            if (!reviewsByProduct[review.product_id]) {
              reviewsByProduct[review.product_id] = [];
            }
            reviewsByProduct[review.product_id].push(review);
          });
          products.forEach(product => {
            product.reviews = reviewsByProduct[product.id] || [];
            // Ensure avgRating is always a number (0 if no reviews)
            if (product.reviews.length > 0) {
              const sum = product.reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
              product.avgRating = Number((sum / product.reviews.length).toFixed(1));
            } else {
              product.avgRating = 0;
            }
            product.reviewCount = Number(product.reviews.length) || 0;
          });
        } else {
          // If reviews query failed, ensure all products have default values
          products.forEach(product => {
            product.reviews = [];
            product.avgRating = 0;
            product.reviewCount = 0;
          });
        }
        // Ensure all products have avgRating and reviewCount (safety check)
        products.forEach(product => {
          if (typeof product.avgRating === 'undefined' || product.avgRating === null) {
            product.avgRating = 0;
          }
          if (typeof product.reviewCount === 'undefined' || product.reviewCount === null) {
            product.reviewCount = 0;
          }
          product.avgRating = Number(product.avgRating) || 0;
          product.reviewCount = Number(product.reviewCount) || 0;
        });
        callback(products);
      }
    );
  }

  // Helper to fetch home page data
  const getHomePageData = () => {
    // 1. Get Hot Deals (Parent products only)
    db.all("SELECT * FROM products WHERE (active = 1 OR active = 'on') AND parent_id IS NULL AND (hot_deal = 1 OR is_hot_deal = 1) ORDER BY id DESC LIMIT 6", [], (err, hotDeals) => {
      if (err) hotDeals = [];

      const proceedWithHotDeals = (finalHotDeals) => {
        calculateProductRatings(finalHotDeals, (ratedHotDeals) => {
          const processedHotDeals = ratedHotDeals;

          // 2. Get Best Sellers (Parent products only)
          db.all(`SELECT p.*, COUNT(o.id) as order_count 
                  FROM products p 
                  LEFT JOIN orders o ON p.id = o.product_id
                  WHERE (p.active = 1 OR p.active = 'on') AND p.parent_id IS NULL
                  GROUP BY p.id
                  HAVING (p.best_seller = 1 OR p.is_best_seller = 1)
                  ORDER BY (p.best_seller = 1 OR p.is_best_seller = 1) DESC, order_count DESC, p.id DESC 
                  LIMIT 6`,
            [],
            (err, bestSellers) => {
              if (err) bestSellers = [];
              calculateProductRatings(bestSellers, (ratedBestSellers) => {
                const processedBestSellers = ratedBestSellers;

                // 3. Get Recently Delivered orders
                db.all(`SELECT o.id, o.created_at, COALESCE(p.name_ar, p.name_en, p.name) as product_name
                        FROM orders o
                        LEFT JOIN products p ON o.product_id = p.id
                        WHERE o.status = 'Delivered'
                        ORDER BY o.created_at DESC
                        LIMIT 6`,
                  [],
                  (err, recentDeliveries) => {
                    if (err) recentDeliveries = [];

                    // 4. Get active slideshow items
                    db.all("SELECT * FROM slideshow WHERE active = 1 ORDER BY display_order ASC, id ASC LIMIT 5", [], (err, slideshow) => {
                      if (err) slideshow = [];
                      res.render('index', {
                        title,
                        hotDeals: processedHotDeals,
                        bestSellers: processedBestSellers,
                        recentDeliveries,
                        slideshow: slideshow || [],
                        user: req.session.user,
                        lang
                      });
                    });
                  }
                );
              });
            }
          );
        });
      };

      proceedWithHotDeals(hotDeals || []);
    });
  };

  getHomePageData();
});

app.get('/products', (req, res) => {
  const search = req.query.q || '';
  const platform = req.query.platform || '';
  const type = req.query.type || '';
  const group = req.query.group || '';
  const edition = req.query.edition || '';
  const sort = req.query.sort || '';
  const active = req.query.active || '1';
  const hotDeal = req.query.hot_deal || '';
  const bestSeller = req.query.best_seller || '';
  const lang = req.session.lang || 'ar';
  const minPrice = parseFloat(req.query.min_price) || 0;
  const maxPrice = parseFloat(req.query.max_price) || 999999;

  // Render Helper
  const renderGallery = (products) => {
    const translateProductType = (type, userLang) => {
      if (!type) return type;
      const typeKey = type.toLowerCase().replace(/\s+/g, '-');
      const langKey = userLang || 'ar';
      if (translations[langKey] && translations[langKey][typeKey]) {
        return translations[langKey][typeKey];
      }
      return type;
    };

    const processedProducts = (products || []).map(product => {
      const description = lang === 'ar' ? (product.description_ar || product.description_en) : (product.description_en || product.description_ar);
      product.description_preview = description ? (description.length > 150 ? description.substring(0, 150) + '...' : description) : '';
      product.display_price = (product.on_sale && product.sale_price_jd) ? product.sale_price_jd : (product.price_jd || 0);
      product.original_price = product.on_sale && product.sale_price_jd ? product.price_jd : null;
      return product;
    });

    const title = lang === 'ar' ? 'العروض | Gaming Zone' : 'Products | Gaming Zone';
    res.render('products', {
      title,
      products: processedProducts,
      user: res.locals.user,
      query: search,
      platform,
      type,
      group,
      edition,
      sort,
      active,
      hotDeal,
      bestSeller,
      min_price: minPrice,
      max_price: maxPrice,
      translateProductType,
      lang
    });
  };

  // Start with parent products (Robust check)
  let query = "SELECT * FROM products WHERE (parent_id IS NULL OR parent_id = 0 OR parent_id = '' OR parent_id = 'null')";
  let params = [];

  if (active === '1') { query += " AND active = 1"; }
  else if (active === '0') { query += " AND active = 0"; }

  if (hotDeal === '1') { query += " AND is_hot_deal = 1"; }
  if (bestSeller === '1') { query += " AND is_best_seller = 1"; }

  if (search) {
    query += " AND (name_ar LIKE ? OR name_en LIKE ? OR description_ar LIKE ? OR description_en LIKE ?)";
    const searchParam = `%${search}%`;
    params.push(searchParam, searchParam, searchParam, searchParam);
  }

  if (platform && platform !== 'All') {
    query += " AND platform = ?";
    params.push(platform);
  }

  if (group && group !== 'All') {
    query += " AND category_group = ?";
    params.push(group);
  }

  if (edition && edition !== 'All') {
    query += " AND duration_edition LIKE ?";
    params.push(`%${edition}%`);
  }

  if (type && type !== 'All') {
    query += " AND type = ?";
    params.push(type);
  }

  // Price Range
  query += " AND (COALESCE(CASE WHEN on_sale = 1 AND sale_price_jd IS NOT NULL THEN sale_price_jd ELSE price_jd END, 0)) BETWEEN ? AND ?";
  params.push(minPrice, maxPrice);

  // Sort
  if (sort === 'price-low') {
    query += " ORDER BY CASE WHEN on_sale = 1 AND sale_price_jd IS NOT NULL THEN sale_price_jd ELSE price_jd END ASC";
  } else if (sort === 'price-high') {
    query += " ORDER BY CASE WHEN on_sale = 1 AND sale_price_jd IS NOT NULL THEN sale_price_jd ELSE price_jd END DESC";
  } else if (sort === 'newest-first') {
    query += " ORDER BY id DESC";
  } else {
    query += " ORDER BY display_order ASC, id DESC";
  }

  db.all(query, params, (err, products) => {
    if (err || !products || products.length === 0) {
      return renderGallery([]);
    }

    // Get reviews and canReview
    const productIds = products.map(p => p.id);
    const placeholders = productIds.map(() => '?').join(',');

    db.all(`SELECT r.*, u.name as user_name FROM reviews r 
            JOIN users u ON r.user_id = u.id 
            WHERE r.product_id IN(${placeholders})`, productIds, (err, reviews) => {

      const reviewsByProduct = {};
      if (!err && reviews) {
        reviews.forEach(r => {
          if (!reviewsByProduct[r.product_id]) reviewsByProduct[r.product_id] = [];
          reviewsByProduct[r.product_id].push(r);
        });
      }

      products.forEach(p => {
        p.reviews = reviewsByProduct[p.id] || [];
        p.reviewCount = p.reviews.length;
        p.avgRating = p.reviewCount > 0
          ? Number((p.reviews.reduce((s, r) => s + (r.rating || 0), 0) / p.reviewCount).toFixed(1))
          : 0;
      });

      if (req.session.user) {
        db.all(`SELECT product_id FROM orders WHERE user_id = ? AND status = 'Delivered'`, [req.session.user.id], (err, delivered) => {
          const deliveredIds = new Set((delivered || []).map(o => o.product_id));
          products.forEach(p => p.canReview = deliveredIds.has(p.id));
          renderGallery(products);
        });
      } else {
        products.forEach(p => p.canReview = false);
        renderGallery(products);
      }
    });
  });
});

app.get('/register', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تسجيل حساب جديد' : 'Register';
  res.render('register', { title, error: null });
});

app.post('/register', (req, res) => {
  const { name, email, password, phone } = req.body;
  const lang = req.session.lang || 'ar';

  if (!name || !email || !password) {
    const error = lang === 'ar' ? 'جميع الحقول مطلوبة' : 'All fields are required';
    const title = lang === 'ar' ? 'تسجيل حساب جديد' : 'Register';
    return res.render('register', { title, error });
  }

  if (password.length < 6) {
    const error = lang === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters';
    const title = lang === 'ar' ? 'تسجيل حساب جديد' : 'Register';
    return res.render('register', { title, error });
  }

  // Check if email already exists
  db.get("SELECT id FROM users WHERE email = ?", [email], (err, existing) => {
    if (existing) {
      const error = lang === 'ar' ? 'البريد الإلكتروني مستخدم بالفعل' : 'Email already in use';
      const title = lang === 'ar' ? 'تسجيل حساب جديد' : 'Register';
      return res.render('register', { title, error });
    }

    bcrypt.hash(password, 10, (err, hash) => {
      if (err) {
        const error = lang === 'ar' ? 'خطأ في التشفير' : 'Encryption error';
        const title = lang === 'ar' ? 'تسجيل حساب جديد' : 'Register';
        return res.render('register', { title, error });
      }

      // Create user with is_verified=0 (requires OTP)
      db.run(`INSERT INTO users(provider, email, password_hash, name, phone, is_verified)
  VALUES(?, ?, ?, ?, ?, ?)`,
        ['local', email, hash, name, phone || null, 0],
        function (err) {
          if (err) {
            const error = lang === 'ar' ? 'خطأ في التسجيل' : 'Registration error';
            const title = lang === 'ar' ? 'تسجيل حساب جديد' : 'Register';
            return res.render('register', { title, error });
          }

          const userId = this.lastID;

          // Create OTP request
          createOTPRequest(userId, email, 'verify_signup', (err, otpData) => {
            if (err) {
              console.error('Error creating OTP:', err);
              // Still create user, but mark as unverified
              req.session.user = { id: userId, name, email };
              return res.redirect('/verify-email?error=otp_failed');
            }

            // Send OTP email (non-fatal)
            const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز التحقق' : 'Gaming Zone | Verification Code';
            const emailText = lang === 'ar'
              ? `كود التحقق الخاص بك هو: ${otpData.code} `
              : `Your verification code is: ${otpData.code} `;
            const emailHtml = buildOtpEmailHtml('verify_signup', otpData.code, lang);

            sendEmail(email, emailSubject, emailText, emailHtml).then((sent) => {
              if (!sent) {
                console.log('⚠️  OTP created but email not sent. User can still verify with code from database.');
              }
            });

            req.session.user = { id: userId, name, email };
            req.session.pendingVerification = { email, purpose: 'verify_signup' };
            res.redirect('/verify-email');
          });
        }
      );
    });
  });
});

app.get('/verify-email', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'التحقق من البريد الإلكتروني' : 'Verify Email';
  res.render('verify-email', { title, error: null, email: req.session.user.email });
});

app.post('/verify-email', (req, res) => {
  const { code } = req.body;
  const userId = req.session.user?.id;
  const email = req.session.user?.email;
  const lang = req.session.lang || 'ar';

  if (!userId || !code || !email) {
    const error = lang === 'ar' ? 'يرجى إدخال الكود' : 'Please enter the code';
    const title = lang === 'ar' ? 'التحقق من البريد الإلكتروني' : 'Verify Email';
    return res.render('verify-email', { title, error, email: email || '' });
  }

  // Verify OTP using new system
  verifyOTP(email, 'verify_signup', code, (valid, errorMsg) => {
    if (!valid) {
      const error = lang === 'ar'
        ? (errorMsg === 'Invalid OTP code' ? 'كود التحقق غير صحيح' :
          errorMsg === 'Maximum attempts exceeded' ? 'تم تجاوز الحد الأقصى للمحاولات' :
            'كود التحقق منتهي الصلاحية')
        : errorMsg;
      const title = lang === 'ar' ? 'التحقق من البريد الإلكتروني' : 'Verify Email';
      return res.render('verify-email', { title, error, email });
    }

    // OTP verified, update user
    db.run("UPDATE users SET is_verified = 1 WHERE id = ?", [userId], (err) => {
      if (err) {
        console.error(err);
        const error = lang === 'ar' ? 'خطأ في التحقق' : 'Verification error';
        const title = lang === 'ar' ? 'التحقق من البريد الإلكتروني' : 'Verify Email';
        return res.render('verify-email', { title, error, email });
      }

      delete req.session.pendingVerification;
      res.redirect('/products?verified=1');
    });
  });
});

app.post('/resend-code', (req, res) => {
  const userId = req.session.user?.id;
  const email = req.session.user?.email;
  if (!userId || !email) {
    return res.redirect('/login');
  }

  const lang = req.session.lang || 'ar';

  // Check cooldown using OTP system
  canResendOTP(email, 'verify_signup', (canResend) => {
    if (!canResend) {
      const error = lang === 'ar' ? 'يرجى الانتظار دقيقة واحدة قبل إعادة الإرسال' : 'Please wait 1 minute before resending';
      const title = lang === 'ar' ? 'التحقق من البريد الإلكتروني' : 'Verify Email';
      return res.render('verify-email', { title, error, email });
    }

    // Create new OTP
    createOTPRequest(userId, email, 'verify_signup', (err, otpData) => {
      if (err) {
        console.error('Error creating OTP:', err);
        const error = lang === 'ar' ? 'خطأ في إنشاء الكود' : 'Error creating code';
        const title = lang === 'ar' ? 'التحقق من البريد الإلكتروني' : 'Verify Email';
        return res.render('verify-email', { title, error, email });
      }

      // Send OTP email (non-fatal)
      const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز التحقق' : 'Gaming Zone | Verification Code';
      const emailText = lang === 'ar'
        ? `كود التحقق الخاص بك هو: ${otpData.code} `
        : `Your verification code is: ${otpData.code} `;
      const emailHtml = buildOtpEmailHtml('verify_signup', otpData.code, lang);

      sendEmail(email, emailSubject, emailText, emailHtml).then((sent) => {
        if (!sent) {
          console.log('⚠️  OTP created but email not sent. Code stored in database.');
        }
      });

      res.redirect('/verify-email?resent=1');
    });
  });
});

// Edit Email routes
app.get('/edit-email', (req, res) => {
  // Allow access if user is logged in (even if not verified) OR if there's a pending verification
  if (!req.session.user && !req.session.pendingVerification) {
    return res.redirect('/login');
  }

  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';

  // Get email from session user or pending verification
  let currentEmail = '';
  if (req.session.user && req.session.user.email) {
    currentEmail = req.session.user.email;
  } else if (req.session.pendingVerification && req.session.pendingVerification.email) {
    currentEmail = req.session.pendingVerification.email;
  } else {
    // No email found, redirect to register/login
    return res.redirect('/register');
  }

  res.render('edit-email', { title, error: null, currentEmail, lang });
});

app.post('/edit-email', (req, res) => {
  // Allow if user is logged in OR if there's pending verification
  if (!req.session.user && !req.session.pendingVerification) {
    return res.redirect('/login');
  }

  const { email: newEmail } = req.body;
  const userId = req.session.user ? req.session.user.id : null;
  const lang = req.session.lang || 'ar';

  // Get current email for error display
  let currentEmail = '';
  if (req.session.user && req.session.user.email) {
    currentEmail = req.session.user.email;
  } else if (req.session.pendingVerification && req.session.pendingVerification.email) {
    currentEmail = req.session.pendingVerification.email;
  }

  if (!newEmail || !newEmail.trim()) {
    const error = lang === 'ar' ? 'يرجى إدخال بريد إلكتروني' : 'Please enter an email';
    const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
    return res.render('edit-email', { title, error, currentEmail, lang });
  }

  const email = newEmail.trim().toLowerCase();

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    const error = lang === 'ar' ? 'البريد الإلكتروني غير صحيح' : 'Invalid email format';
    const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
    return res.render('edit-email', { title, error, currentEmail, lang });
  }

  // Check if email already exists (handle case where userId might be null)
  const checkEmail = (callback) => {
    if (userId) {
      db.get("SELECT id FROM users WHERE email = ? AND id != ?", [email, userId], (err, existing) => {
        if (err) {
          console.error(err);
          const error = lang === 'ar' ? 'خطأ في التحقق من البريد' : 'Error checking email';
          const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
          return res.render('edit-email', { title, error, currentEmail, lang });
        }
        if (existing) {
          const error = lang === 'ar' ? 'البريد الإلكتروني مستخدم بالفعل' : 'Email already in use';
          const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
          return res.render('edit-email', { title, error, currentEmail, lang });
        }
        callback();
      });
    } else {
      // No userId, just check if email exists
      db.get("SELECT id FROM users WHERE email = ?", [email], (err, existing) => {
        if (err) {
          console.error(err);
          const error = lang === 'ar' ? 'خطأ في التحقق من البريد' : 'Error checking email';
          const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
          return res.render('edit-email', { title, error, currentEmail, lang });
        }
        if (existing) {
          const error = lang === 'ar' ? 'البريد الإلكتروني مستخدم بالفعل' : 'Email already in use';
          const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
          return res.render('edit-email', { title, error, currentEmail, lang });
        }
        callback();
      });
    }
  };

  checkEmail(() => {
    // Update session pending email
    if (req.session.user) {
      req.session.user.email = email;
    }
    req.session.pendingVerification = { email: email, purpose: 'verify_signup' };

    // Create new OTP for the new email (use userId if available, otherwise use 0 as placeholder)
    const otpUserId = userId || 0;
    createOTPRequest(otpUserId, email, 'verify_signup', (err, otpData) => {
      if (err) {
        console.error('Error creating OTP:', err);
        const error = lang === 'ar' ? 'خطأ في إنشاء الكود' : 'Error creating code';
        const title = lang === 'ar' ? 'تعديل البريد الإلكتروني' : 'Edit Email';
        return res.render('edit-email', { title, error, currentEmail: req.session.user.email || '', lang });
      }

      // Send OTP email
      const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز التحقق' : 'Gaming Zone | Verification Code';
      const emailText = lang === 'ar'
        ? `كود التحقق الخاص بك هو: ${otpData.code} `
        : `Your verification code is: ${otpData.code} `;
      const emailHtml = buildOtpEmailHtml('verify_signup', otpData.code, lang);

      sendEmail(email, emailSubject, emailText, emailHtml).then((sent) => {
        if (!sent) {
          console.log('⚠️  OTP created but email not sent. Code stored in database.');
        }
      });

      res.redirect('/verify-email?email_updated=1');
    });
  });
});

app.get('/login', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تسجيل الدخول' : 'Login';
  res.render('login', { title, error: null });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const lang = req.session.lang || 'ar';

  if (!email || !password) {
    const error = lang === 'ar' ? 'البريد الإلكتروني وكلمة المرور مطلوبان' : 'Email and password are required';
    const title = lang === 'ar' ? 'تسجيل الدخول' : 'Login';
    return res.render('login', { title, error });
  }

  db.get("SELECT * FROM users WHERE email = ? AND provider = 'local'", [email], (err, user) => {
    if (err || !user) {
      const error = lang === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password';
      const title = lang === 'ar' ? 'تسجيل الدخول' : 'Login';
      return res.render('login', { title, error });
    }

    bcrypt.compare(password, user.password_hash, (err, match) => {
      if (err || !match) {
        const error = lang === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password';
        const title = lang === 'ar' ? 'تسجيل الدخول' : 'Login';
        return res.render('login', { title, error });
      }

      // Check if user is banned or deleted
      if (user.is_banned || user.is_deleted) {
        const error = lang === 'ar'
          ? 'تم حظر حسابك أو حذفه. يرجى الاتصال بالدعم.'
          : 'Your account has been banned or deleted. Please contact support.';
        const title = lang === 'ar' ? 'تسجيل الدخول' : 'Login';
        return res.render('login', { title, error });
      }

      // Check if email is verified
      if (!user.is_verified) {
        req.session.user = { id: user.id, name: user.name, email: user.email };
        return res.redirect('/verify-email');
      }

      // Log login activity
      const ip = req.ip || req.connection.remoteAddress || 'unknown';
      const userAgent = req.get('user-agent') || 'unknown';
      db.run("INSERT INTO login_activity (user_id, ip, user_agent) VALUES (?, ?, ?)",
        [user.id, ip, userAgent], (err) => {
          if (err) console.error('Failed to log login activity:', err);
        });

      req.session.user = { id: user.id, name: user.name, email: user.email };
      // Redirect to return URL if exists, otherwise to products
      let returnTo = req.session.returnTo || '/products';

      // Sanitize returnTo - avoid redirecting to data endpoints
      if (returnTo && (returnTo.includes('/cart/data') || returnTo.endsWith('/data') || returnTo.includes('/api/'))) {
        returnTo = '/products';
      }

      delete req.session.returnTo;
      res.redirect(returnTo);
    });
  });
});

// Delete account routes
// Promo code redemption page
app.get('/account/promo', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'كود الدعوة' : 'Promotional Code';
  res.render('account-promo', { title, lang, user: req.session.user });
});

app.post('/account/promo/redeem', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const { code } = req.body;
  const lang = req.session.lang || 'ar';

  if (!code || !code.trim()) {
    return res.json({ success: false, message: lang === 'ar' ? 'يرجى إدخال كود الدعوة' : 'Please enter promotional code' });
  }

  db.get("SELECT * FROM promo_codes WHERE code = ? AND isActive = 1", [code.trim().toUpperCase()], (err, promo) => {
    if (err || !promo) {
      return res.json({ success: false, message: lang === 'ar' ? 'كود الدعوة غير صحيح' : 'Invalid promotional code' });
    }

    // Check expiry
    if (promo.expiresAt) {
      const now = new Date();
      const expiresAt = new Date(promo.expiresAt);
      if (now > expiresAt) {
        return res.json({ success: false, message: lang === 'ar' ? 'كود الدعوة منتهي الصلاحية' : 'Promotional code expired' });
      }
    }

    // Check max uses
    if (promo.maxUses > 0 && promo.usesCount >= promo.maxUses) {
      return res.json({ success: false, message: lang === 'ar' ? 'تم استخدام كود الدعوة بالكامل' : 'Promotional code fully used' });
    }

    // Check if user already redeemed this code
    db.get("SELECT id FROM promo_redemptions WHERE promoId = ? AND userId = ?", [promo.id, userId], (err, redemption) => {
      if (err) {
        return res.json({ success: false, message: lang === 'ar' ? 'حدث خطأ' : 'An error occurred' });
      }

      if (redemption) {
        return res.json({ success: false, message: lang === 'ar' ? 'لقد استخدمت هذا الكود من قبل' : 'You have already used this code' });
      }

      // Process redemption based on type
      if (promo.type === 'WALLET_CREDIT') {
        const amount = promo.amountJD || 0;
        if (amount <= 0) {
          return res.json({ success: false, message: lang === 'ar' ? 'مبلغ غير صحيح' : 'Invalid amount' });
        }

        db.serialize(() => {
          // Add to wallet
          db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) + ? WHERE id = ?", [amount, userId], (err) => {
            if (err) {
              return res.json({ success: false, message: lang === 'ar' ? 'فشل إضافة الرصيد' : 'Failed to add credit' });
            }

            // Log wallet transaction
            db.run("INSERT INTO wallet_transactions (user_id, amount, type, ref, note) VALUES (?, ?, ?, ?, ?)",
              [userId, amount, 'promo', `promo_${promo.id} `, `Promo code: ${promo.code} `], () => { });

            // Record redemption
            db.run("INSERT INTO promo_redemptions (promoId, userId, effectJson) VALUES (?, ?, ?)",
              [promo.id, userId, JSON.stringify({ type: 'WALLET_CREDIT', amount: amount })], () => { });

            // Update uses count
            db.run("UPDATE promo_codes SET usesCount = usesCount + 1 WHERE id = ?", [promo.id], () => { });

            res.json({
              success: true,
              message: lang === 'ar' ? `تم إضافة ${amount.toFixed(2)} JD إلى محفظتك بنجاح!` : `Successfully added ${amount.toFixed(2)} JD to your wallet!`,
              type: 'wallet',
              amount: amount
            });
          });
        });
      } else if (promo.type === 'FREE_PRODUCT') {
        if (!promo.productId) {
          return res.json({ success: false, message: lang === 'ar' ? 'منتج غير محدد' : 'Product not specified' });
        }

        // Get product
        db.get("SELECT * FROM products WHERE id = ? AND active = 1", [promo.productId], (err, product) => {
          if (err || !product) {
            return res.json({ success: false, message: lang === 'ar' ? 'المنتج غير موجود' : 'Product not found' });
          }

          // Create order with total = 0
          const orderNumber = 'MG-PROMO-' + Date.now() + '-' + userId;
          db.run(`INSERT INTO orders(order_number, user_id, product_id, quantity, subtotal_jd, total_jd, payment_status, status, promoOrder, promoCodeId, created_at)
  VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [orderNumber, userId, promo.productId, 1, 0, 0, 'Paid', 'Delivered', 1, promo.id, new Date().toISOString()],
            function (err) {
              if (err) {
                console.error('Error creating promo order:', err);
                return res.json({ success: false, message: lang === 'ar' ? 'فشل إنشاء الطلب' : 'Failed to create order' });
              }

              // Record redemption
              db.run("INSERT INTO promo_redemptions (promoId, userId, effectJson) VALUES (?, ?, ?)",
                [promo.id, userId, JSON.stringify({ type: 'FREE_PRODUCT', productId: promo.productId, orderId: this.lastID })], () => { });

              // Update uses count
              db.run("UPDATE promo_codes SET usesCount = usesCount + 1 WHERE id = ?", [promo.id], () => { });

              res.json({
                success: true,
                message: lang === 'ar' ? 'تم تفعيل المنتج المجاني بنجاح' : 'Free product activated successfully',
                type: 'product',
                orderId: this.lastID
              });
            }
          );
        });
      } else {
        return res.json({ success: false, message: lang === 'ar' ? 'نوع كود غير صحيح' : 'Invalid promo type' });
      }
    });
  });
});

app.get('/account/delete', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'حذف الحساب' : 'Delete Account';
  res.render('delete-account', { title, lang });
});

app.post('/account/delete', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const { password } = req.body;

  // Verify password if provided
  if (password) {
    db.get("SELECT password_hash FROM users WHERE id = ?", [userId], (err, user) => {
      if (err || !user) {
        return res.redirect('/account/delete?error=user_not_found');
      }

      bcrypt.compare(password, user.password_hash, (err, match) => {
        if (err || !match) {
          return res.redirect('/account/delete?error=password_incorrect');
        }

        performAccountDeletion(userId, req, res, lang);
      });
    });
  } else {
    performAccountDeletion(userId, req, res, lang);
  }
});

function performAccountDeletion(userId, req, res, lang) {
  // Soft delete: mark as deleted instead of hard delete
  db.serialize(() => {
    // Anonymize user data
    const anonymizedEmail = `deleted_${userId}_${Date.now()} @deleted.local`;
    const anonymizedName = 'Deleted User';

    db.run("UPDATE users SET is_deleted = 1, email = ?, name = ? WHERE id = ?",
      [anonymizedEmail, anonymizedName, userId], (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/account?error=delete_failed');
        }

        // Destroy session and redirect
        req.session.destroy((err) => {
          if (err) console.error(err);
          const message = lang === 'ar' ? 'account_deleted' : 'account_deleted';
          res.redirect(`/?success=${message}`);
        });
      });
  });
}

app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    res.redirect('/');
  });
});

app.get('/forgot-password', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'نسيت كلمة المرور' : 'Forgot Password';
  res.render('forgot-password', { title, error: null, success: null });
});

app.post('/forgot-password', (req, res) => {
  const { email } = req.body;
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'نسيت كلمة المرور' : 'Forgot Password';

  if (!email) {
    const error = lang === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter your email';
    return res.render('forgot-password', { title, error, success: null });
  }

  db.get("SELECT id, name FROM users WHERE email = ?", [email], (err, user) => {
    // Don't reveal if email exists (security)
    const success = lang === 'ar'
      ? 'إذا كان البريد الإلكتروني مسجلاً، سيتم إرسال كود إعادة التعيين'
      : 'If the email is registered, a reset code will be sent';

    if (err || !user) {
      return res.render('forgot-password', { title, error: null, success });
    }

    // Check cooldown
    canResendOTP(email, 'reset_password', (canResend) => {
      if (!canResend) {
        const error = lang === 'ar' ? 'يرجى الانتظار دقيقة واحدة قبل إعادة الإرسال' : 'Please wait 1 minute before resending';
        return res.render('forgot-password', { title, error, success: null });
      }

      // Create OTP request
      createOTPRequest(user.id, email, 'reset_password', (err, otpData) => {
        if (err) {
          console.error('Error creating OTP:', err);
          return res.render('forgot-password', { title, error: null, success });
        }

        // Send OTP email (non-fatal)
        const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز إعادة تعيين كلمة المرور' : 'Gaming Zone | Reset Password Code';
        const emailText = lang === 'ar'
          ? `كود إعادة التعيين الخاص بك هو: ${otpData.code}`
          : `Your password reset code is: ${otpData.code}`;
        const emailHtml = buildOtpEmailHtml('reset_password', otpData.code, lang);

        sendEmail(email, emailSubject, emailText, emailHtml).then((sent) => {
          if (!sent) {
            console.log('⚠️  OTP created but email not sent. Code stored in database.');
          }
        });

        // Always redirect to reset-password page (don't reveal if email exists)
        res.redirect('/reset-password?email=' + encodeURIComponent(email));
      });
    });
  });
});

app.get('/reset-password', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'إعادة تعيين كلمة المرور' : 'Reset Password';
  const email = req.query.email || '';
  res.render('reset-password', { title, error: null, email, success: null });
});

app.post('/reset-password', (req, res) => {
  const { email, code, password } = req.body;
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'إعادة تعيين كلمة المرور' : 'Reset Password';

  if (!email || !code || !password) {
    const error = lang === 'ar' ? 'جميع الحقول مطلوبة' : 'All fields are required';
    return res.render('reset-password', { title, error, email });
  }

  // Password policy: min 8 characters (user types their own password)
  if (password.length < 8) {
    const error = lang === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters';
    return res.render('reset-password', { title, error, email });
  }

  // Verify OTP using new system
  verifyOTP(email, 'reset_password', code, (valid, errorMsg) => {
    if (!valid) {
      const error = lang === 'ar'
        ? (errorMsg === 'Invalid OTP code' ? 'كود إعادة التعيين غير صحيح' :
          errorMsg === 'Maximum attempts exceeded' ? 'تم تجاوز الحد الأقصى للمحاولات' :
            'كود إعادة التعيين منتهي الصلاحية')
        : errorMsg;
      return res.render('reset-password', { title, error, email });
    }

    // OTP verified, update password
    bcrypt.hash(password, 10, (err, hash) => {
      if (err) {
        const error = lang === 'ar' ? 'خطأ في التشفير' : 'Encryption error';
        return res.render('reset-password', { title, error, email });
      }

      db.run("UPDATE users SET password_hash = ? WHERE email = ?",
        [hash, email],
        (err) => {
          if (err) {
            console.error(err);
            const error = lang === 'ar' ? 'خطأ في تحديث كلمة المرور' : 'Error updating password';
            return res.render('reset-password', { title, error, email });
          }
          const successMsg = lang === 'ar'
            ? 'تم تحديث كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.'
            : 'Password updated successfully. You can now login.';
          res.redirect('/login?success=' + encodeURIComponent(successMsg));
        }
      );
    });
  });
});

// Resend reset password code
app.post('/reset-password/resend', (req, res) => {
  const { email } = req.body;
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'إعادة تعيين كلمة المرور' : 'Reset Password';

  if (!email) {
    return res.redirect('/forgot-password?error=email_required');
  }

  // Check if user exists (but don't reveal)
  db.get("SELECT id FROM users WHERE email = ?", [email], (err, user) => {
    // Always show same message (security)
    const success = lang === 'ar'
      ? 'إذا كان البريد الإلكتروني مسجلاً، سيتم إرسال كود جديد'
      : 'If the email is registered, a new code will be sent';

    if (err || !user) {
      return res.render('reset-password', { title, error: null, email, success });
    }

    // Check cooldown
    canResendOTP(email, 'reset_password', (canResend) => {
      if (!canResend) {
        const error = lang === 'ar' ? 'يرجى الانتظار دقيقة واحدة قبل إعادة الإرسال' : 'Please wait 1 minute before resending';
        return res.render('reset-password', { title, error, email, success: null });
      }

      // Create new OTP
      createOTPRequest(user.id, email, 'reset_password', (err, otpData) => {
        if (err) {
          console.error('Error creating OTP:', err);
          return res.render('reset-password', { title, error: null, email, success });
        }

        // Send OTP email (non-fatal)
        const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز إعادة تعيين كلمة المرور' : 'Gaming Zone | Reset Password Code';
        const emailText = lang === 'ar'
          ? `كود إعادة التعيين الخاص بك هو: ${otpData.code}`
          : `Your password reset code is: ${otpData.code}`;
        const emailHtml = buildOtpEmailHtml('reset_password', otpData.code, lang);

        sendEmail(email, emailSubject, emailText, emailHtml).then((sent) => {
          if (!sent) {
            console.log('⚠️  OTP created but email not sent. Code stored in database.');
          }
        });

        res.render('reset-password', { title, error: null, email, success });
      });
    });
  });
});

// Checkout routes
// Cart Routes
app.post('/cart/add', requireUser, (req, res) => {
  const { productId } = req.body;
  const userId = req.session.user.id;

  if (!req.session.cart) {
    req.session.cart = [];
  }

  db.get("SELECT * FROM products WHERE id = ? AND active = 1", [productId], (err, product) => {
    if (err || !product) {
      return res.json({ success: false, message: 'Product not found' });
    }

    // Check stock availability
    if (product.track_stock === 1) {
      const currentStock = product.stock || 0;
      const existingIndex = req.session.cart.findIndex(item => item.productId == productId);
      const currentQty = existingIndex >= 0 ? req.session.cart[existingIndex].quantity : 0;

      if (currentStock <= 0) {
        const lang = req.session.lang || 'ar';
        return res.json({
          success: false,
          message: lang === 'ar' ? 'نفدت الكمية' : 'Out of stock'
        });
      }

      if (currentQty + 1 > currentStock) {
        const lang = req.session.lang || 'ar';
        return res.json({
          success: false,
          message: lang === 'ar' ? `المتاح فقط ${currentStock} قطعة` : `Only ${currentStock} available`
        });
      }
    }

    // Check if product already in cart
    const existingIndex = req.session.cart.findIndex(item => item.productId == productId);
    if (existingIndex >= 0) {
      req.session.cart[existingIndex].quantity += 1;
    } else {
      const displayPrice = (product.on_sale && product.sale_price_jd) ? product.sale_price_jd : product.price_jd;
      req.session.cart.push({
        productId: product.id,
        name_ar: product.name_ar,
        name_en: product.name_en,
        platform: product.platform,
        type: product.type,
        price_jd: displayPrice,
        old_price_jd: product.old_price_jd || null,
        image_url: product.image_url,
        quantity: 1
      });
    }

    const cartCount = req.session.cart.reduce((sum, item) => sum + item.quantity, 0);
    const lang = req.session.lang || 'ar';
    res.json({
      success: true,
      cartCount,
      message: lang === 'ar' ? 'تمت الإضافة للسلة' : 'Added to cart'
    });
  });
});

app.post('/cart/update', requireUser, (req, res) => {
  const { productId, quantity } = req.body;

  if (!req.session.cart) {
    return res.json({ success: false, message: 'Cart is empty' });
  }

  const existingIndex = req.session.cart.findIndex(item => item.productId == productId);
  if (existingIndex < 0) {
    return res.json({ success: false, message: 'Item not in cart' });
  }

  const qty = parseInt(quantity) || 0;
  if (qty <= 0) {
    // Remove item
    req.session.cart.splice(existingIndex, 1);
  } else {
    // Check stock
    db.get("SELECT track_stock, stock FROM products WHERE id = ?", [productId], (err, product) => {
      if (!err && product && product.track_stock === 1) {
        const currentStock = product.stock || 0;
        if (qty > currentStock) {
          const lang = req.session.lang || 'ar';
          return res.json({
            success: false,
            message: lang === 'ar' ? `المتاح فقط ${currentStock} قطعة` : `Only ${currentStock} available`
          });
        }
      }

      req.session.cart[existingIndex].quantity = qty;
      const cartCount = req.session.cart.reduce((sum, item) => sum + item.quantity, 0);
      const subtotal = req.session.cart.reduce((sum, item) => sum + (item.price_jd * item.quantity), 0);
      const lang = req.session.lang || 'ar';
      res.json({
        success: true,
        cartCount,
        subtotal: subtotal.toFixed(2),
        message: lang === 'ar' ? 'تم تحديث الكمية' : 'Quantity updated'
      });
    });
    return;
  }

  const cartCount = req.session.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = req.session.cart.reduce((sum, item) => sum + (item.price_jd * item.quantity), 0);
  const lang = req.session.lang || 'ar';
  res.json({
    success: true,
    cartCount,
    subtotal: subtotal.toFixed(2),
    message: lang === 'ar' ? 'تم حذف المنتج' : 'Item removed'
  });
});

app.post('/cart/remove', requireUser, (req, res) => {
  const { productId } = req.body;

  if (!req.session.cart) {
    return res.json({ success: false, message: 'Cart is empty' });
  }

  req.session.cart = req.session.cart.filter(item => item.productId != productId);
  const cartCount = req.session.cart.reduce((sum, item) => sum + item.quantity, 0);
  res.json({ success: true, cartCount, message: 'تم الحذف من السلة' });
});

app.get('/cart/count', (req, res) => {
  // Don't require authentication - just return 0 if no user/cart
  const cartCount = (req.session.cart && req.session.user) ? req.session.cart.reduce((sum, item) => sum + item.quantity, 0) : 0;
  res.json({ success: true, count: cartCount });
});

app.get('/cart/data', requireUser, (req, res) => {
  const cart = req.session.cart || [];
  let total = 0;
  const items = [];

  cart.forEach(item => {
    const itemTotal = (item.price_jd || 0) * (item.quantity || 1);
    total += itemTotal;
    items.push({
      id: item.productId,
      name: item.name_ar || item.name_en || 'Product',
      price_jd: item.price_jd || 0,
      quantity: item.quantity || 1,
      image_url: item.image_url || '/images/placeholder.png'
    });
  });

  res.json({
    success: true,
    items: items,
    total: total,
    count: cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
  });
});

app.get('/cart', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'السلة' : 'Cart';
  const cart = req.session.cart || [];

  // Calculate total
  let total = 0;
  cart.forEach(item => {
    total += item.price_jd * item.quantity;
  });

  res.render('cart', { title, cart, total, lang });
});

// Apply discount code endpoint (for /payment/cart)
app.post('/payment/cart/apply-discount', requireUser, (req, res) => {
  const { discount_code } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const cart = req.session.cart || [];

  if (!discount_code) {
    return res.json({ success: false, message: lang === 'ar' ? 'يرجى إدخال كود الخصم' : 'Please enter discount code' });
  }

  // Calculate subtotal
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price_jd * item.quantity;
  });

  db.get(`SELECT * FROM discounts WHERE code = ? AND active = 1`, [discount_code], (err, discount) => {
    if (err || !discount) {
      return res.json({ success: false, message: lang === 'ar' ? 'كود الخصم غير صحيح ❌' : 'Invalid discount code ❌' });
    }

    const now = new Date();
    const startsAt = new Date(discount.starts_at);
    const endsAt = new Date(discount.ends_at);

    if (now < startsAt || now > endsAt) {
      return res.json({ success: false, message: lang === 'ar' ? 'كود الخصم منتهي الصلاحية' : 'Discount code expired' });
    }

    if (discount.max_uses_total > 0 && discount.used_count >= discount.max_uses_total) {
      return res.json({ success: false, message: lang === 'ar' ? 'تم استخدام كود الخصم بالكامل' : 'Discount code fully used' });
    }

    // Check per-user usage
    db.get(`SELECT COUNT(*) as count FROM discount_uses WHERE discount_id = ? AND user_id = ?`,
      [discount.id, userId],
      (err, usage) => {
        if (err || (discount.max_uses_per_user > 0 && usage.count >= discount.max_uses_per_user)) {
          return res.json({ success: false, message: lang === 'ar' ? 'تم استخدام كود الخصم' : 'Discount code already used' });
        }

        // Calculate discount amount
        let discountAmount = 0;
        if (discount.type === 'percent') {
          discountAmount = subtotal * (discount.value / 100);
        } else {
          discountAmount = discount.value;
        }
        discountAmount = Math.min(discountAmount, subtotal);

        // Store in session
        req.session.appliedDiscount = {
          code: discount_code,
          discountId: discount.id,
          amount: discountAmount,
          type: discount.type,
          value: discount.value
        };

        const finalTotal = subtotal - discountAmount;
        res.json({
          success: true,
          message: lang === 'ar' ? 'تم تطبيق كود الخصم ✅' : 'Discount code applied ✅',
          discountAmount: discountAmount.toFixed(2),
          finalTotal: finalTotal.toFixed(2)
        });
      }
    );
  });
});

// Remove discount endpoint
app.post('/payment/cart/remove-discount', requireUser, (req, res) => {
  delete req.session.appliedDiscount;
  const lang = req.session.lang || 'ar';
  res.json({ success: true, message: lang === 'ar' ? 'تم إزالة الخصم' : 'Discount removed' });
});

// Checkout redirects to payment/cart
app.get('/checkout', requireUser, (req, res) => {
  // Preserve query parameters if any
  const query = req.url.includes('?') ? req.url.split('?')[1] : '';
  const redirectUrl = query ? `/payment/cart?${query}` : '/payment/cart';
  res.redirect(redirectUrl);
});

// Single product checkout removed - redirect to products
app.get('/checkout/:productId', requireUser, (req, res) => {
  return res.redirect('/products');
});

app.post('/checkout/:productId', requireUser, (req, res) => {
  // Redirect to products - single product checkout removed
  return res.redirect('/products');
});

// Payment route for cart-based checkout (shows payment page with order summary)
app.get('/payment/cart', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const pendingCheckout = req.session.pendingCheckout;

  // If no pending checkout, create one from cart
  if (!pendingCheckout || pendingCheckout.type !== 'cart') {
    const cart = req.session.cart || [];

    if (cart.length === 0) {
      return res.redirect('/cart');
    }

    // Calculate totals
    let subtotal = 0;
    cart.forEach(item => {
      subtotal += item.price_jd * item.quantity;
    });

    let discountAmount = 0;
    let discountId = null;
    let discount_code = null;

    // Use applied discount from session
    if (req.session.appliedDiscount) {
      discount_code = req.session.appliedDiscount.code;
      discountId = req.session.appliedDiscount.discountId;
      discountAmount = req.session.appliedDiscount.amount;
    }

    // Store checkout data in session
    req.session.pendingCheckout = {
      type: 'cart',
      cart: cart,
      notes: null,
      subtotal: subtotal,
      discount_code: discount_code,
      discountId: discountId,
      discountAmount: discountAmount,
      total: subtotal - discountAmount,
      createdAt: new Date().toISOString()
    };
  }

  const title = lang === 'ar' ? 'إتمام الدفع' : 'Complete Payment';

  // Get user wallet balance
  db.get("SELECT store_credit FROM users WHERE id = ?", [userId], (err, user) => {
    const walletBalance = user && user.store_credit ? parseFloat(user.store_credit) : 0;

    // Get active payment methods
    db.all("SELECT * FROM payment_methods WHERE active = 1 ORDER BY display_order ASC, id ASC", [], (err, paymentMethods) => {
      if (err) {
        console.error('[PAYMENT] Error fetching payment methods:', err);
        paymentMethods = [];
      }
      if (!paymentMethods) {
        paymentMethods = [];
      }

      // Fetch full product details for cart items
      const cart = req.session.pendingCheckout.cart;
      const productIds = cart.map(item => item.productId);
      const placeholders = productIds.map(() => '?').join(',');

      db.all(`SELECT * FROM products WHERE id IN (${placeholders}) AND active = 1`, productIds, (err, products) => {
        if (err) {
          console.error('[PAYMENT] Error fetching products:', err);
          products = [];
        }

        // Merge cart items with product details
        const cartWithProducts = cart.map(cartItem => {
          const product = products.find(p => p.id == cartItem.productId);
          return { ...cartItem, product };
        }).filter(item => item.product);

        // Build a virtual order object from cart data for the payment template
        const virtualOrder = {
          id: 'cart-' + Date.now(),
          type: 'cart',
          cart: cartWithProducts,
          subtotal_jd: req.session.pendingCheckout.subtotal,
          discount_code: req.session.pendingCheckout.discount_code,
          discount_amount_jd: req.session.pendingCheckout.discountAmount,
          total_jd: req.session.pendingCheckout.total,
          price_jd: req.session.pendingCheckout.total,
          quantity: cart.reduce((sum, item) => sum + item.quantity, 0),
          notes: req.session.pendingCheckout.notes
        };

        res.render('payment', {
          title,
          order: virtualOrder,
          paymentMethods: paymentMethods || [],
          walletBalance: walletBalance,
          query: req.query,
          flash: req.session.flash || null,
          user: req.session.user || null,
          lang: lang,
          isCartCheckout: true
        });
      });
    });
  });
});

// POST handler for /payment/cart (updates notes/discount and redirects back)
app.post('/payment/cart', requireUser, (req, res) => {
  const { notes } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const cart = req.session.cart || [];

  if (cart.length === 0) {
    return res.redirect('/cart');
  }

  // Calculate totals
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price_jd * item.quantity;
  });

  let discountAmount = 0;
  let discountId = null;
  let discount_code = null;

  // Use applied discount from session
  if (req.session.appliedDiscount) {
    discount_code = req.session.appliedDiscount.code;
    discountId = req.session.appliedDiscount.discountId;
    discountAmount = req.session.appliedDiscount.amount;
  }

  // Store checkout data in session (DO NOT create orders yet)
  req.session.pendingCheckout = {
    type: 'cart',
    cart: cart,
    notes: notes || null,
    subtotal: subtotal,
    discount_code: discount_code,
    discountId: discountId,
    discountAmount: discountAmount,
    total: subtotal - discountAmount,
    createdAt: new Date().toISOString()
  };

  // Redirect back to payment page
  res.redirect('/payment/cart');
});

// --- WALLET TOP-UP USER ROUTES ---
app.get('/wallet/topup', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const query = req.query;
  const flash = req.session.flash || null;
  if (req.session.flash) delete req.session.flash;

  db.all("SELECT * FROM topup_payment_methods WHERE active = 1 ORDER BY display_order ASC, id ASC", [], (err, paymentMethods) => {
    res.render('wallet-topup', {
      title: lang === 'en' ? 'Wallet Top-up' : 'شحن المحفظة',
      paymentMethods: paymentMethods || [],
      user: req.session.user,
      lang: lang,
      query: query,
      flash: flash
    });
  });
});

app.post('/wallet/topup', requireUser, upload.single('proof'), (req, res) => {
  const userId = req.session.user.id;
  const { amount, payment_method_id } = req.body;
  const lang = req.session.lang || 'ar';

  if (!amount || !payment_method_id || amount <= 0) {
    req.session.flash = { type: 'error', message: lang === 'en' ? 'Invalid amount or payment method.' : 'المبلغ أو طريقة الدفع غير صالحة.' };
    return res.redirect('/wallet/topup');
  }

  let proof_image = null;
  if (req.file) {
    proof_image = '/uploads/' + req.file.filename;
  }

  // Look up the topup payment method for specific requirements
  db.get("SELECT name_ar, name_en, requires_proof FROM topup_payment_methods WHERE id = ?", [payment_method_id], (err, method) => {
    if (err) {
      console.error('Error fetching payment method info:', err);
      req.session.flash = { type: 'error', message: lang === 'en' ? 'Server error.' : 'حدث خطأ في الخادم.' };
      return res.redirect('/wallet/topup');
    }

    const methodName = method ? (lang === 'en' ? method.name_en : method.name_ar) : 'Unknown';
    const isAutoApprove = method && Number(method.requires_proof) === 0;
    const initialStatus = isAutoApprove ? 'Approved' : 'Pending';

    // DEBUG LOGGING
    try {
      const fs = require('fs');
      fs.appendFileSync('debug_topup.log', `[${new Date().toISOString()}] ID: ${payment_method_id}, Method: ${JSON.stringify(method)}, isAuto: ${isAutoApprove}, Status: ${initialStatus}\n`);
    } catch (e) { }

    db.run(`INSERT INTO wallet_topup_requests (user_id, amount, payment_method_id, payment_method, proof_image, status) VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, amount, payment_method_id, methodName, proof_image, initialStatus],
      function (err) {
        if (err) {
          console.error('Error creating wallet topup request:', err);
          req.session.flash = { type: 'error', message: lang === 'en' ? 'Server error processing request.' : 'حدث خطأ في الخادم.' };
          return res.redirect('/wallet/topup');
        }

        const topupId = this.lastID;

        if (isAutoApprove) {
          // AUTOMATIC APPROVAL LOGIC
          db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) + ? WHERE id = ?", [amount, userId], (err) => {
            if (err) {
              console.error('Error updating user credit for auto-topup:', err);
            } else {
              db.run(`INSERT INTO wallet_transactions (user_id, amount, type, ref, note) VALUES (?, ?, 'topup', ?, ?)`,
                [userId, amount, `topup_${topupId}`, `Automatic top-up via ${methodName}`]);
            }
          });

          // Send "Approved" email immediately
          if (req.session.user && req.session.user.email) {
            const subject = lang === 'en' ? 'Top-up Successfully Added' : 'تمت إضافة الرصيد بنجاح';
            const emailText = lang === 'en'
              ? `Your top-up of ${amount} JD via ${methodName} has been automatically approved and added to your wallet.`
              : `تمت الموافقة تلقائياً على طلب شحن محفظتك بقيمة ${amount} دينار عبر ${methodName} وإضافة الرصيد لحسابك.`;

            const title = lang === 'en' ? 'Payment Approved' : 'تم تأكيد الدفع';
            const content = `
              <tr>
                <td style="padding: 40px;">
                  <h2 style="margin: 0 0 15px 0; color: #10b981; font-size: 20px; font-weight: 700; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    ${lang === 'en' ? 'Automated Top-up' : 'شحن تلقائي'}
                  </h2>
                  <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 20px; border: 1px solid rgba(255,255,255,0.06);">
                    <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                      <strong style="color: #06b6d4;">${lang === 'en' ? 'Amount:' : 'المبلغ:'}</strong> ${amount} JD
                    </p>
                    <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                      <strong style="color: #06b6d4;">${lang === 'en' ? 'Method:' : 'الطريقة:'}</strong> ${methodName}
                    </p>
                    <p style="margin: 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                      <strong style="color: #06b6d4;">${lang === 'en' ? 'Status:' : 'الحالة:'}</strong> ${lang === 'en' ? 'Success (Auto)' : 'تمت الإضافة'}
                    </p>
                  </div>
                  <p style="margin: 25px 0 0 0; color: #64748b; font-size: 13px; line-height: 1.6; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    ${lang === 'en' ? 'The funds are now available in your store balance. Happy gaming!' : 'الرصيد متاح الآن في محفظتك. نتمنى لك تجربة ممتعة!'}
                  </p>
                </td>
              </tr>
            `;
            const emailHtml = buildEmailTemplate(title, content, lang);
            sendEmail(req.session.user.email, subject, emailText, emailHtml);
          }

          req.session.flash = { type: 'success', message: lang === 'en' ? 'Top-up added to your account successfully!' : 'تمت إضافة الرصيد إلى حسابك بنجاح!' };
        } else {
          // PENDING APPROVAL LOGIC (Normal)
          if (req.session.user && req.session.user.email) {
            const subject = lang === 'en' ? 'Top-up Request Received' : 'تم استلام طلب الشحن';
            const emailText = lang === 'en'
              ? `Your top-up request for ${amount} JD via ${methodName} has been received and is pending review.`
              : `لقد تم استلام طلب شحن محفظتك بقيمة ${amount} دينار عبر ${methodName} وهو قيد المراجعة الآن.`;

            const title = lang === 'en' ? 'Top-up Request Received' : 'تم استلام طلب الشحن';
            const content = `
              <tr>
                <td style="padding: 40px;">
                  <h2 style="margin: 0 0 15px 0; color: #fff; font-size: 20px; font-weight: 700; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    ${lang === 'en' ? 'Request Details' : 'تفاصيل الطلب'}
                  </h2>
                  <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 20px; border: 1px solid rgba(255,255,255,0.06);">
                    <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                      <strong style="color: #06b6d4;">${lang === 'en' ? 'Amount:' : 'المبلغ:'}</strong> ${amount} JD
                    </p>
                    <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                      <strong style="color: #06b6d4;">${lang === 'en' ? 'Method:' : 'الطريقة:'}</strong> ${methodName}
                    </p>
                    <p style="margin: 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                      <strong style="color: #06b6d4;">${lang === 'en' ? 'Status:' : 'الحالة:'}</strong> ${lang === 'en' ? 'Pending Review' : 'قيد المراجعة'}
                    </p>
                  </div>
                  <p style="margin: 25px 0 0 0; color: #64748b; font-size: 13px; line-height: 1.6; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    ${lang === 'en' ? 'We will notify you once your request is processed.' : 'سنقوم بإعلامك فور معالجة طلبك.'}
                  </p>
                </td>
              </tr>
            `;
            const emailHtml = buildEmailTemplate(title, content, lang);
            sendEmail(req.session.user.email, subject, emailText, emailHtml);
          }

          req.session.flash = { type: 'success', message: lang === 'en' ? 'Top-up request submitted successfully! Pending review.' : 'تم تقديم طلب الشحن بنجاح! بانتظار المراجعة.' };
        }

        res.redirect('/wallet/topup');
      }
    );
  });
});
// ---------------------------------

// Payment route for single product checkout (no order created yet)
app.get('/payment/product', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const pendingCheckout = req.session.pendingCheckout;

  if (!pendingCheckout || pendingCheckout.type !== 'single') {
    return res.redirect('/products');
  }

  const title = lang === 'ar' ? 'إتمام الدفع' : 'Complete Payment';

  // Get user wallet balance
  db.get("SELECT store_credit FROM users WHERE id = ?", [userId], (err, user) => {
    const walletBalance = user && user.store_credit ? parseFloat(user.store_credit) : 0;

    // Get active payment methods
    db.all("SELECT * FROM payment_methods WHERE active = 1 ORDER BY display_order ASC, id ASC", [], (err, paymentMethods) => {
      if (err) {
        console.error('[PAYMENT] Error fetching payment methods:', err);
        paymentMethods = [];
      }
      if (!paymentMethods) {
        paymentMethods = [];
      }

      // Build a virtual order object from product data for the payment template
      const product = pendingCheckout.product;
      const virtualOrder = {
        id: 'product-' + Date.now(),
        type: 'single',
        product_id: pendingCheckout.productId,
        name_ar: product.name_ar,
        name_en: product.name_en,
        platform: product.platform,
        type: product.type,
        image_url: product.image_url,
        price_jd: product.price_jd,
        subtotal_jd: pendingCheckout.subtotal,
        discount_code: pendingCheckout.discount_code,
        discount_amount_jd: pendingCheckout.discountAmount,
        total_jd: pendingCheckout.total,
        quantity: pendingCheckout.quantity,
        notes: pendingCheckout.notes
      };

      res.render('payment', {
        title,
        order: virtualOrder,
        paymentMethods: paymentMethods || [],
        walletBalance: walletBalance,
        query: req.query,
        flash: req.session.flash || null,
        user: req.session.user || null,
        lang: lang,
        isProductCheckout: true
      });
    });
  });
});

// Alias route - redirect to main payment route
app.get('/pay/:orderId', requireUser, (req, res) => {
  return res.redirect('/payment/' + req.params.orderId);
});

app.get('/payment/:orderId', requireUser, (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  console.log('[PAYMENT_DEBUG] orderId=', orderId, 'userId=', userId);

  const title = lang === 'ar' ? 'إتمام الدفع' : 'Complete Payment';

  db.get(`SELECT o.*,
                 p.name_ar,
                 p.name_en,
                 p.platform,
                 p.type,
                 p.image_url,
                 p.price_jd
          FROM orders o 
          JOIN products p ON o.product_id = p.id 
          WHERE o.id = ? AND o.user_id = ?`,
    [orderId, userId],
    (err, order) => {
      if (err) {
        console.error('[PAYMENT_SQL_ERROR]', err);
        console.error('[PAYMENT_SQL_ERROR] orderId=', orderId, 'userId=', userId, 'error=', err.message, 'code=', err.code);
        // TEMPORARILY render payment page with error instead of redirecting
        return res.status(500).render('payment', {
          title,
          order: null,
          paymentMethods: [],
          error: 'PAYMENT_ERROR: ' + err.message,
          lang
        });
      }
      if (!order) {
        console.error('[PAYMENT_NOT_FOUND] orderId=', orderId, 'userId=', userId);
        db.get(`SELECT id, user_id, order_number FROM orders WHERE id = ?`, [orderId], (err, orderCheck) => {
          if (err) {
            console.error(`[PAYMENT] Error checking order existence:`, err);
          } else if (orderCheck) {
            console.log(`[PAYMENT] Order ${orderId} exists but user_id is ${orderCheck.user_id}, expected ${userId}`);
          } else {
            console.log(`[PAYMENT] Order ${orderId} does not exist in database`);
          }
        });
        // TEMPORARILY render payment page with error instead of redirecting
        return res.status(404).render('payment', {
          title,
          order: null,
          paymentMethods: [],
          error: 'PAYMENT_NOT_FOUND: Order not found or unauthorized',
          lang
        });
      }

      // Get user wallet balance
      db.get("SELECT store_credit FROM users WHERE id = ?", [userId], (err, user) => {
        const walletBalance = user && user.store_credit ? parseFloat(user.store_credit) : 0;

        // Get active payment methods
        db.all("SELECT * FROM payment_methods WHERE active = 1 ORDER BY display_order ASC, id ASC", [], (err, paymentMethods) => {
          if (err) {
            console.error('[PAYMENT] Error fetching payment methods:', err);
            paymentMethods = [];
          }
          if (!paymentMethods) {
            paymentMethods = [];
          }

          // Get query parameters for success/error messages
          const query = req.query;

          // Get flash messages and clear them
          const flash = req.session.flash || null;
          if (req.session.flash) {
            delete req.session.flash;
          }

          res.render('payment', {
            title,
            order,
            paymentMethods: paymentMethods || [],
            walletBalance: walletBalance,
            query,
            flash,
            user: req.session.user || null,
            lang: lang
          });
        });
      });
    }
  );
});

// Payment proof submission for cart checkout (creates orders)
app.post('/payment/cart/proof', requireUser, upload.single('proof'), (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const payment_method_id = req.body.payment_method_id;
  const use_wallet_raw = req.body.use_wallet;
  function parseUseWallet(v) {
    if (Array.isArray(v)) {
      return v.some(x => x === '1' || x === 1 || x === 'on' || x === 'true' || x === true);
    }
    return v === '1' || v === 1 || v === 'on' || v === 'true' || v === true;
  }
  const useWalletFlag = parseUseWallet(use_wallet_raw);
  const pendingCheckout = req.session.pendingCheckout;

  if (!pendingCheckout || pendingCheckout.type !== 'cart') {
    return res.redirect('/cart');
  }

  // Get payment method to check if proof is required
  db.get("SELECT * FROM payment_methods WHERE id = ?", [payment_method_id], (err, paymentMethod) => {
    if (err) paymentMethod = null;

    let requiresProof = paymentMethod ? paymentMethod.requires_proof === 1 : true;

    // Check wallet coverage first (will be recalculated inside wallet balance check)
    // For now, just get the initial requirement

    // Calculate payment fee
    let paymentFee = 0;
    if (paymentMethod) {
      const baseTotal = pendingCheckout.total;
      if (paymentMethod.fee_percent > 0) {
        paymentFee += (baseTotal * paymentMethod.fee_percent / 100);
      }
      if (paymentMethod.fee_amount > 0) {
        paymentFee += paymentMethod.fee_amount;
      }
    }

    const totalWithFee = pendingCheckout.total + paymentFee;

    // Get user wallet balance and calculate wallet usage
    db.get("SELECT store_credit FROM users WHERE id = ?", [userId], (err, user) => {
      const walletBalance = user && user.store_credit ? parseFloat(user.store_credit) : 0;
      const useWalletBalance = useWalletFlag;
      const walletAmountUsed = useWalletBalance ? Math.min(walletBalance, totalWithFee) : 0;
      const finalTotal = Math.max(0, totalWithFee - walletAmountUsed);
      const isFullyCovered = finalTotal <= 0.01; // Allow small rounding differences

      // If fully covered by wallet, no proof required
      if (isFullyCovered) {
        requiresProof = false;
      }

      // Check proof requirement again after wallet calculation
      if (requiresProof && !req.file && !isFullyCovered) {
        return res.redirect('/payment/cart?error=no_file');
      }

      // NOW create orders from cart
      const cart = pendingCheckout.cart;
      const total = pendingCheckout.total;
      const subtotal = pendingCheckout.subtotal;
      const discountAmount = pendingCheckout.discountAmount;
      const discount_code = pendingCheckout.discount_code;
      const discountId = pendingCheckout.discountId;
      const notes = pendingCheckout.notes;
      const orderNumber = 'MG-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

      let ordersCreated = 0;
      const orderIds = [];

      cart.forEach((item, index) => {
        const itemSubtotal = item.price_jd * item.quantity;
        const itemDiscount = discountAmount / cart.length;
        const itemTotal = itemSubtotal - itemDiscount;
        const itemWalletUsed = walletAmountUsed / cart.length;
        const itemPaymentFee = paymentFee / cart.length;

        db.run(`INSERT INTO orders (order_number, user_id, product_id, quantity, subtotal_jd, discount_code, discount_amount_jd, total_jd, payment_status, notes, status, payment_method_id, payment_fee, wallet_amount_used)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [orderNumber + '-' + index, userId, item.productId, item.quantity, itemSubtotal,
          discount_code || null, itemDiscount, itemTotal, requiresProof ? 'Proof Submitted' : 'Paid', notes || null, 'New', payment_method_id || null, itemPaymentFee, itemWalletUsed],
          function (err) {
            if (err) {
              console.error('Error creating order:', err);
            } else {
              ordersCreated++;
              orderIds.push(this.lastID);

              // Decrement stock for this item (ONLY when order is created)
              db.get("SELECT track_stock, stock FROM products WHERE id = ?", [item.productId], (err, product) => {
                if (!err && product && product.track_stock === 1) {
                  const newStock = Math.max(0, (product.stock || 0) - item.quantity);
                  db.run("UPDATE products SET stock = ? WHERE id = ?", [newStock, item.productId], (err) => {
                    if (err) console.error('Error updating stock:', err);
                  });
                }
              });

              // Record discount usage if applicable
              if (discountId && index === 0) {
                db.run(`INSERT INTO discount_uses (discount_id, user_id, order_id) VALUES (?, ?, ?)`,
                  [discountId, userId, this.lastID],
                  () => {
                    db.run(`UPDATE discounts SET used_count = used_count + 1 WHERE id = ?`, [discountId]);
                  }
                );
              }

              // If all orders created, handle payment proof and emails
              if (ordersCreated === cart.length) {
                const orderId = orderIds[0]; // Use first order for proof

                if (req.file && requiresProof) {
                  const imageUrl = '/uploads/' + req.file.filename;
                  db.run("INSERT INTO payment_proofs (user_id, order_id, image_url) VALUES (?, ?, ?)",
                    [userId, orderId, imageUrl],
                    (err) => {
                      if (err) {
                        console.error(err);
                        return res.redirect('/payment/cart?error=upload_failed');
                      }
                      completeCheckout();
                    }
                  );
                } else {
                  completeCheckout();
                }

                function completeCheckout() {
                  // Deduct wallet balance if used
                  if (walletAmountUsed > 0) {
                    db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) - ? WHERE id = ?",
                      [walletAmountUsed, userId], (err) => {
                        if (err) {
                          console.error('[WALLET] Error deducting wallet balance:', err);
                        } else {
                          // Log wallet transaction
                          db.run(`INSERT INTO wallet_transactions (user_id, amount, type, ref, note) 
                                VALUES (?, ?, ?, ?, ?)`,
                            [userId, -walletAmountUsed, 'purchase', `order_${orderIds[0]}`,
                              `Used for order ${orderNumber}`], (err) => {
                                if (err) console.error('[WALLET] Error logging wallet transaction:', err);
                              });
                          console.log('[WALLET] Deducted', walletAmountUsed, 'JD from user', userId, 'for order', orderNumber);
                        }
                      });
                  }

                  // Send emails
                  sendOrderNotificationEmail(userId, orderIds, cart, total, notes, discount_code);

                  db.get("SELECT email, name FROM users WHERE id = ?", [userId], (err, user) => {
                    if (!err && user && user.email) {
                      const userLang = req.session.lang || 'ar';
                      const firstOrder = cart[0];
                      const productName = userLang === 'ar' ? (firstOrder.name_ar || firstOrder.name_en) : (firstOrder.name_en || firstOrder.name_ar);
                      const orderNumber = orderIds[0] ? `MG-${orderIds[0]}` : 'N/A';

                      const emailSubject = userLang === 'ar'
                        ? `تأكيد الطلب #${orderNumber} - Gaming Zone`
                        : `Order Confirmation #${orderNumber} - Gaming Zone`;

                      const emailHtml = buildOrderConfirmationEmailHtml(
                        orderNumber,
                        productName,
                        firstOrder.platform || 'N/A',
                        firstOrder.type || 'N/A',
                        firstOrder.quantity || 1,
                        total,
                        discount_code || null,
                        discountAmount || 0,
                        userLang
                      );

                      const emailText = userLang === 'ar'
                        ? `شكراً لك على طلبك!\n\nرقم الطلب: ${orderNumber}\nالمنتج: ${productName}\nالمبلغ الإجمالي: ${total.toFixed(2)} JD`
                        : `Thank you for your order!\n\nOrder Number: ${orderNumber}\nProduct: ${productName}\nTotal Amount: ${total.toFixed(2)} JD`;

                      sendEmail(user.email, emailSubject, emailText, emailHtml).then((sent) => {
                        if (sent) {
                          console.log('[EMAIL] ✅ Order confirmation email sent to customer:', user.email);
                        }
                      });
                    }
                  });

                  // Clear cart, discount, and pending checkout
                  req.session.cart = [];
                  delete req.session.appliedDiscount;
                  delete req.session.pendingCheckout;

                  const successMsg = lang === 'ar'
                    ? 'تم إرسال إثبات الدفع بنجاح! سيتم مراجعة الطلب وإرسال بيانات الحساب إلى بريدك الإلكتروني.'
                    : 'Payment proof submitted successfully! Your order will be reviewed and account details will be sent to your email.';
                  res.redirect(`/order-summary/${orderIds[0]}?success=${encodeURIComponent(successMsg)}`);
                }
              }
            }
          }
        );
      });
    });
  });

  // Payment proof submission for single product checkout (creates order)
  app.post('/payment/product/proof', requireUser, upload.single('proof'), (req, res) => {
    const userId = req.session.user.id;
    const lang = req.session.lang || 'ar';
    const payment_method_id = req.body.payment_method_id;
    const use_wallet_raw = req.body.use_wallet;
    function parseUseWallet(v) {
      if (Array.isArray(v)) {
        return v.some(x => x === '1' || x === 1 || x === 'on' || x === 'true' || x === true);
      }
      return v === '1' || v === 1 || v === 'on' || v === 'true' || v === true;
    }
    const useWalletFlag = parseUseWallet(use_wallet_raw);
    const pendingCheckout = req.session.pendingCheckout;

    if (!pendingCheckout || pendingCheckout.type !== 'single') {
      return res.redirect('/products');
    }

    // Get payment method to check if proof is required
    db.get("SELECT * FROM payment_methods WHERE id = ?", [payment_method_id], (err, paymentMethod) => {
      if (err) paymentMethod = null;

      let requiresProof = paymentMethod ? paymentMethod.requires_proof === 1 : true;

      // Calculate payment fee
      let paymentFee = 0;
      if (paymentMethod) {
        const baseTotal = pendingCheckout.total;
        if (paymentMethod.fee_percent > 0) {
          paymentFee += (baseTotal * paymentMethod.fee_percent / 100);
        }
        if (paymentMethod.fee_amount > 0) {
          paymentFee += paymentMethod.fee_amount;
        }
      }

      const totalWithFee = pendingCheckout.total + paymentFee;

      // Get user wallet balance and calculate wallet usage
      db.get("SELECT store_credit FROM users WHERE id = ?", [userId], (err, user) => {
        const walletBalance = user && user.store_credit ? parseFloat(user.store_credit) : 0;
        const useWalletBalance = useWalletFlag;
        const walletAmountUsed = useWalletBalance ? Math.min(walletBalance, totalWithFee) : 0;
        const finalTotal = Math.max(0, totalWithFee - walletAmountUsed);
        const isFullyCovered = finalTotal <= 0.01; // Allow small rounding differences

        // If fully covered by wallet, no proof required
        if (isFullyCovered) {
          requiresProof = false;
        }

        // Check proof requirement again after wallet calculation
        if (requiresProof && !req.file && !isFullyCovered) {
          return res.redirect('/payment/product/pay?error=no_file');
        }

        // NOW create order from product
        const product = pendingCheckout.product;
        const productId = pendingCheckout.productId;
        const qty = pendingCheckout.quantity;
        const subtotal = pendingCheckout.subtotal;
        const discountAmount = pendingCheckout.discountAmount;
        const discount_code = pendingCheckout.discount_code;
        const discountId = pendingCheckout.discountId;
        const notes = pendingCheckout.notes;
        const total = pendingCheckout.total;

        const timestamp = Date.now();
        const random = Math.random().toString(36).substr(2, 8).toUpperCase();
        const orderNumber = `MG-${timestamp}-${random}`;

        db.run(`INSERT INTO orders (order_number, user_id, product_id, quantity, subtotal_jd, discount_code, discount_amount_jd, total_jd, payment_status, notes, status, payment_method_id, payment_fee, wallet_amount_used)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [orderNumber, userId, productId, qty, subtotal, discount_code || null, discountAmount, total, requiresProof ? 'Proof Submitted' : 'Paid', notes || null, 'New', payment_method_id || null, paymentFee, walletAmountUsed],
          function (err) {
            if (err) {
              console.error(err);
              return res.redirect('/products?error=order_failed');
            }

            const orderId = this.lastID;

            // Decrement stock (ONLY when order is created)
            db.get("SELECT track_stock, stock FROM products WHERE id = ?", [productId], (err, product) => {
              if (!err && product && product.track_stock === 1) {
                const newStock = Math.max(0, (product.stock || 0) - qty);
                db.run("UPDATE products SET stock = ? WHERE id = ?", [newStock, productId], (err) => {
                  if (err) console.error('Error updating stock:', err);
                });
              }
            });

            // Record discount usage
            if (discountId) {
              db.run(`INSERT INTO discount_uses (discount_id, user_id, order_id) VALUES (?, ?, ?)`,
                [discountId, userId, orderId],
                () => {
                  db.run(`UPDATE discounts SET used_count = used_count + 1 WHERE id = ?`, [discountId]);
                }
              );
            }

            // Handle payment proof
            if (req.file && requiresProof) {
              const imageUrl = '/uploads/' + req.file.filename;
              db.run("INSERT INTO payment_proofs (user_id, order_id, image_url) VALUES (?, ?, ?)",
                [userId, orderId, imageUrl],
                (err) => {
                  if (err) {
                    console.error(err);
                    return res.redirect('/payment/product/pay?error=upload_failed');
                  }
                  completeProductCheckout();
                }
              );
            } else {
              completeProductCheckout();
            }

            function completeProductCheckout() {
              // Deduct wallet balance if used
              if (walletAmountUsed > 0) {
                db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) - ? WHERE id = ?",
                  [walletAmountUsed, userId], (err) => {
                    if (err) {
                      console.error('[WALLET] Error deducting wallet balance:', err);
                    } else {
                      // Log wallet transaction
                      db.run(`INSERT INTO wallet_transactions (user_id, amount, type, ref, note) 
                          VALUES (?, ?, ?, ?, ?)`,
                        [userId, -walletAmountUsed, 'purchase', `order_${orderId}`,
                          `Used for order ${orderNumber}`], (err) => {
                            if (err) console.error('[WALLET] Error logging wallet transaction:', err);
                          });
                      console.log('[WALLET] Deducted', walletAmountUsed, 'JD from user', userId, 'for order', orderNumber);
                    }
                  });
              }

              // Send order confirmation email
              db.get("SELECT email, name FROM users WHERE id = ?", [userId], (err, user) => {
                if (!err && user && user.email) {
                  const userLang = req.session.lang || 'ar';
                  const product = pendingCheckout.product;
                  const productName = userLang === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar);
                  const orderNumber = orderId ? `MG-${orderId}` : 'N/A';

                  const emailSubject = userLang === 'ar'
                    ? `تأكيد الطلب #${orderNumber} - Gaming Zone`
                    : `Order Confirmation #${orderNumber} - Gaming Zone`;

                  const emailHtml = buildOrderConfirmationEmailHtml(
                    orderNumber,
                    productName,
                    product.platform || 'N/A',
                    product.type || 'N/A',
                    pendingCheckout.quantity,
                    pendingCheckout.total,
                    pendingCheckout.discount_code || null,
                    pendingCheckout.discountAmount || 0,
                    userLang
                  );

                  const emailText = userLang === 'ar'
                    ? `شكراً لك على طلبك!\n\nرقم الطلب: ${orderNumber}\nالمنتج: ${productName}\nالمبلغ الإجمالي: ${pendingCheckout.total.toFixed(2)} JD`
                    : `Thank you for your order!\n\nOrder Number: ${orderNumber}\nProduct: ${productName}\nTotal Amount: ${pendingCheckout.total.toFixed(2)} JD`;

                  sendEmail(user.email, emailSubject, emailText, emailHtml).then((sent) => {
                    if (sent) {
                      console.log('[EMAIL] ✅ Order confirmation email sent to customer:', user.email);
                    }
                  });
                }
              });

              // Clear pending checkout
              delete req.session.pendingCheckout;

              const successMsg = lang === 'ar'
                ? 'تم إرسال إثبات الدفع بنجاح! سيتم مراجعة الطلب وإرسال بيانات الحساب إلى بريدك الإلكتروني.'
                : 'Payment proof submitted successfully! Your order will be reviewed and account details will be sent to your email.';
              res.redirect(`/order-summary/${orderId}?success=${encodeURIComponent(successMsg)}`);
            }
          }
        );
      });
    });
  });
});

app.post('/payment/:orderId/proof', requireUser, upload.single('proof'), (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const { payment_method_id } = req.body;

  // Get payment method to check if proof is required
  db.get("SELECT * FROM payment_methods WHERE id = ?", [payment_method_id], (err, paymentMethod) => {
    if (err) paymentMethod = null;

    const requiresProof = paymentMethod ? paymentMethod.requires_proof === 1 : true;

    if (requiresProof && !req.file) {
      return res.redirect(`/payment/${orderId}?error=no_file`);
    }

    db.get("SELECT * FROM orders WHERE id = ? AND user_id = ?", [orderId, userId], (err, order) => {
      if (err || !order) {
        return res.redirect('/my-orders');
      }

      // Update order with payment method
      db.run("UPDATE orders SET payment_method_id = ? WHERE id = ?", [payment_method_id || null, orderId], () => {
        if (req.file) {
          const imageUrl = '/uploads/' + req.file.filename;

          db.run("INSERT INTO payment_proofs (user_id, order_id, image_url) VALUES (?, ?, ?)",
            [userId, orderId, imageUrl],
            (err) => {
              if (err) {
                console.error(err);
                return res.redirect(`/payment/${orderId}?error=upload_failed`);
              }

              db.run("UPDATE orders SET payment_status = ? WHERE id = ?", ['Proof Submitted', orderId], () => {
                // Get order details for email
                db.get(`SELECT u.name, u.email, 
                               COALESCE(p.name_en, p.name_ar, '') as product_name,
                               p.name_ar, p.name_en,
                               o.total_jd, o.discount_code 
                  FROM orders o 
                  JOIN users u ON o.user_id = u.id 
                  JOIN products p ON o.product_id = p.id 
                  WHERE o.id = ?`,
                  [orderId],
                  (err, details) => {
                    if (!err && details) {
                      const emailSubject = lang === 'ar'
                        ? `إثبات دفع جديد - طلب #${orderId}`
                        : `New Payment Proof - Order #${orderId}`;
                      const emailText = lang === 'ar'
                        ? `طلب جديد #${orderId}\nالعميل: ${details.name} (${details.email})\nالمنتج: ${details.product_name}\nالمبلغ: ${details.total_jd} JD${details.discount_code ? `\nكود الخصم: ${details.discount_code}` : ''}`
                        : `New Order #${orderId}\nCustomer: ${details.name} (${details.email})\nProduct: ${details.product_name}\nAmount: ${details.total_jd} JD${details.discount_code ? `\nDiscount Code: ${details.discount_code}` : ''}`;

                      const emailHtml = lang === 'ar'
                        ? `<h2>إثبات دفع جديد</h2>
                     <p><strong>رقم الطلب:</strong> #${orderId}</p>
                     <p><strong>العميل:</strong> ${details.name} (${details.email})</p>
                     <p><strong>المنتج:</strong> ${details.product_name}</p>
                     <p><strong>المبلغ:</strong> ${details.total_jd} JD</p>
                     ${details.discount_code ? `<p><strong>كود الخصم:</strong> ${details.discount_code}</p>` : ''}
                     <p>تم رفع صورة إثبات الدفع.</p>`
                        : `<h2>New Payment Proof</h2>
                     <p><strong>Order ID:</strong> #${orderId}</p>
                     <p><strong>Customer:</strong> ${details.name} (${details.email})</p>
                     <p><strong>Product:</strong> ${details.product_name}</p>
                     <p><strong>Amount:</strong> ${details.total_jd} JD</p>
                     ${details.discount_code ? `<p><strong>Discount Code:</strong> ${details.discount_code}</p>` : ''}
                     <p>Payment proof image has been uploaded.</p>`;

                      const attachmentPath = path.join(__dirname, 'public', imageUrl);
                      const attachments = fs.existsSync(attachmentPath)
                        ? [{ path: attachmentPath }]
                        : [];

                      const adminEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_NOTIFY_EMAIL || 'support@gamingzone.com';
                      sendEmail(adminEmail, emailSubject, emailText, emailHtml, attachments)
                        .then((sent) => {
                          if (!sent) {
                            console.log('⚠️  Payment proof saved but email notification failed. Action stored successfully.');
                          }
                        });
                    } else {
                      console.log('⚠️  Payment proof saved but could not fetch order details for email.');
                    }

                    // Redirect to order summary page with success message
                    const successMsg = lang === 'ar'
                      ? 'تم إرسال إثبات الدفع بنجاح! سيتم مراجعة الطلب وإرسال بيانات الحساب إلى بريدك الإلكتروني.'
                      : 'Payment proof submitted successfully! Your order will be reviewed and account details will be sent to your email.';
                    res.redirect(`/order-summary/${orderId}?success=${encodeURIComponent(successMsg)}`);
                  }
                );
              });
            }
          );
        } else {
          // No proof required, just update payment status
          db.run("UPDATE orders SET payment_status = ? WHERE id = ?", ['Paid', orderId], () => {
            res.redirect(`/payment/${orderId}?success=${encodeURIComponent(lang === 'ar' ? 'تم إرسال الدفع بنجاح' : 'Payment submitted successfully')}`);
          });
        }
      });
    });
  });
});

app.get('/order-success', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تم استلام طلبك' : 'Order Received';
  res.render('order-success', { title });
});

// Order summary page (after payment proof submission)
app.get('/order-summary/:orderId', requireUser, (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  db.get(`SELECT o.*, p.name_ar, p.name_en, p.platform, p.type 
          FROM orders o 
          JOIN products p ON o.product_id = p.id 
          WHERE o.id = ? AND o.user_id = ?`,
    [orderId, userId],
    (err, order) => {
      if (err || !order) {
        return res.redirect('/my-orders?error=order_not_found');
      }

      const title = lang === 'ar' ? 'ملخص الطلب' : 'Order Summary';
      const query = req.query; // For success/error messages
      res.render('order-summary', { title, order, lang, query });
    }
  );
});

app.get('/my-orders', requireUser, (req, res) => {
  console.log('[ROUTE] GET /my-orders hit');
  const user_id = req.session.user.id;
  const lang = req.session.lang || 'ar';

  // Final SQL query: Returns image, type, status, prices, quantity, unit price, line total
  const query = `SELECT 
    o.id,
    o.order_number,
    o.user_id,
    o.product_id,
    o.quantity,
    o.subtotal_jd,
    o.discount_code,
    o.discount_amount_jd,
    o.total_jd,
    o.payment_status,
    o.notes,
    o.status,
    o.status_message,
    o.created_at,
    p.name as product_name,
    p.name_ar,
    p.name_en,
    p.platform,
    p.type,
    p.image_url,
    COALESCE(o.subtotal_jd / NULLIF(o.quantity, 0), p.price_jd) as unit_price,
    COALESCE(o.subtotal_jd, p.price_jd * o.quantity) as line_total
          FROM orders o 
          JOIN products p ON o.product_id = p.id 
          WHERE o.user_id = ? 
    ORDER BY o.created_at DESC`;

  console.log('[MY-ORDERS] SQL Query:', query);
  console.log('[MY-ORDERS] User ID:', user_id);

  db.all(query, [user_id], (err, orders) => {
    if (err) {
      console.error('[MY-ORDERS] Database error:', err);
      orders = [];
    }
    console.log(`[MY-ORDERS] Found ${orders ? orders.length : 0} orders for user ${user_id}`);
    if (orders && orders.length > 0) {
      console.log('[MY-ORDERS] Sample order fields:', {
        id: orders[0].id,
        has_image_url: !!orders[0].image_url,
        has_type: !!orders[0].type,
        has_platform: !!orders[0].platform,
        has_status: !!orders[0].status,
        unit_price: orders[0].unit_price,
        line_total: orders[0].line_total
      });
    }
    const title = lang === 'ar' ? 'طلباتي' : 'My Orders';
    res.render('my-orders', { title, orders: orders || [], lang });
  });
});

app.get('/my-games', requireUser, (req, res) => {
  console.log('[ROUTE] GET /my-games hit');
  const user_id = req.session.user.id;
  const lang = req.session.lang || 'ar';

  // Final SQL query: Returns image, type, status for delivered orders
  const query = `SELECT 
    o.id,
    o.order_number,
    o.user_id,
    o.product_id,
    o.quantity,
    o.status,
    o.created_at,
    p.name as product_name,
    p.name_ar,
    p.name_en,
    p.platform,
    p.type,
    p.image_url,
    COALESCE(o.order_number, 'MG-' || o.id) as order_number
    FROM orders o 
    JOIN products p ON o.product_id = p.id 
    WHERE o.user_id = ? AND o.status = 'Delivered'
    ORDER BY o.created_at DESC`;

  console.log('[MY-GAMES] SQL Query:', query);
  console.log('[MY-GAMES] User ID:', user_id);

  db.all(query, [user_id], (err, games) => {
    if (err) {
      console.error('[MY-GAMES] Database error:', err);
      games = [];
    }
    console.log(`[MY-GAMES] Found ${games ? games.length : 0} games for user ${user_id}`);
    if (games && games.length > 0) {
      console.log('[MY-GAMES] Sample game fields:', {
        id: games[0].id,
        has_image_url: !!games[0].image_url,
        has_image_path: !!games[0].image_path,
        has_type: !!games[0].type,
        has_platform: !!games[0].platform,
        has_status: !!games[0].status
      });
    }
    const title = lang === 'ar' ? 'ألعابي / التفعيلات' : 'My Games / Activations';
    res.render('my-games', { title, games: games || [], lang });
  });
});

app.get('/account', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const { error, success } = req.query;

  // 1. Get core user data
  db.get("SELECT * FROM users WHERE id = ? AND (is_deleted IS NULL OR is_deleted = 0)", [userId], (err, user) => {
    if (err || !user) return res.redirect('/login');

    // 2. Parallel-ish fetch of stats and activity
    db.get("SELECT COUNT(*) as count FROM orders WHERE user_id = ?", [userId], (err, oCount) => {
      db.get("SELECT COUNT(*) as count FROM tickets WHERE user_id = ?", [userId], (err, tCount) => {
        db.get("SELECT COUNT(*) as count FROM reviews WHERE user_id = ?", [userId], (err, rCount) => {
          db.all("SELECT * FROM login_activity WHERE user_id = ? ORDER BY created_at DESC LIMIT 5", [userId], (err, loginActivity) => {

            // 3. Get User Reviews
            db.all(`SELECT r.*, p.name_ar, p.name_en, p.name FROM reviews r 
                    LEFT JOIN products p ON r.product_id = p.id 
                    WHERE r.user_id = ? ORDER BY r.created_at DESC LIMIT 10`, [userId], (err, userReviews) => {

              // 4. Get User Orders (CRITICAL FIX)
              db.all(`SELECT o.*, p.name_ar, p.name_en, p.name as product_name, p.image_url
                      FROM orders o JOIN products p ON o.product_id = p.id 
                      WHERE o.user_id = ? ORDER BY o.created_at DESC LIMIT 5`, [userId], (err, orders) => {

                const finalOrders = orders || [];
                const finalReviews = userReviews || [];
                const finalLogin = loginActivity || [];

                const title = lang === 'ar' ? 'حسابي' : 'My Account';

                // Error/Success Message Mapping
                let errorMsg = null;
                if (error) {
                  const errMap = {
                    'name_required': lang === 'ar' ? 'الاسم مطلوب' : 'Name is required',
                    'update_failed': lang === 'ar' ? 'فشل التحديث' : 'Update failed',
                    'email_required': lang === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required',
                    'email_exists': lang === 'ar' ? 'البريد الإلكتروني مستخدم بالفعل' : 'Email already exists',
                    'email_mismatch': lang === 'ar' ? 'البريد الإلكتروني غير صحيح' : 'Email mismatch',
                    'password_incorrect': lang === 'ar' ? 'كلمة المرور غير صحيحة' : 'Password incorrect',
                    'user_not_found': lang === 'ar' ? 'المستخدم غير موجود' : 'User not found',
                    'cooldown': lang === 'ar' ? 'يرجى الانتظار قبل إعادة المحاولة' : 'Please wait before retrying',
                    'otp_failed': lang === 'ar' ? 'فشل إنشاء كود التحقق' : 'Failed to create OTP',
                    'invalid_otp': lang === 'ar' ? 'كود التحقق غير صحيح' : 'Invalid OTP code',
                    'max_attempts': lang === 'ar' ? 'تم تجاوز الحد الأقصى للمحاولات' : 'Maximum attempts exceeded',
                    'otp_expired': lang === 'ar' ? 'كود التحقق منتهي الصلاحية' : 'OTP expired',
                    'no_pending_change': lang === 'ar' ? 'لا يوجد تغيير معلق' : 'No pending change',
                    'password_too_short': lang === 'ar' ? 'كلمة المرور قصيرة جداً' : 'Password too short',
                    'encryption_error': lang === 'ar' ? 'خطأ في التشفير' : 'Encryption error',
                    'phone_required': lang === 'ar' ? 'رقم الهاتف مطلوب' : 'Phone number is required',
                    'phone_invalid': lang === 'ar' ? 'رقم الهاتف غير صحيح' : 'Invalid phone number'
                  };
                  errorMsg = errMap[error] || error;
                }

                let successMsg = null;
                if (success) {
                  const succMap = {
                    'name_updated': lang === 'ar' ? 'تم تحديث الاسم بنجاح' : 'Name updated successfully',
                    'email_updated': lang === 'ar' ? 'تم تحديث البريد الإلكتروني بنجاح' : 'Email updated successfully',
                    'password_updated': lang === 'ar' ? 'تم تحديث كلمة المرور بنجاح' : 'Password updated successfully',
                    'phone_updated': lang === 'ar' ? 'تم تحديث رقم الهاتف بنجاح' : 'Phone number updated successfully',
                    'otp_sent': lang === 'ar' ? 'تم إرسال كود التحقق إلى بريدك الإلكتروني.' : 'Verification code sent to your email.',
                    'phone_otp_sent': lang === 'ar' ? 'تم إرسال كود التحقق إلى بريدك الإلكتروني.' : 'Verification code sent to your email.',
                    'preferences_updated': lang === 'ar' ? 'تم تحديث التفضيلات بنجاح' : 'Preferences updated successfully',
                    '2fa_enabled': lang === 'ar' ? 'تم تفعيل المصادقة الثنائية' : '2FA enabled',
                    '2fa_disabled': lang === 'ar' ? 'تم إلغاء تفعيل المصادقة الثنائية' : '2FA disabled'
                  };
                  successMsg = succMap[success] || success;
                }

                res.render('account', {
                  title,
                  user,
                  orderCount: oCount?.count || 0,
                  ticketCount: tCount?.count || 0,
                  reviewCount: rCount?.count || 0,
                  walletBalance: user.store_credit || 0,
                  loginActivity: finalLogin,
                  userReviews: finalReviews,
                  orders: finalOrders,
                  error: errorMsg,
                  success: successMsg,
                  lang
                });
              });
            });
          });
        });
      });
    });
  });
});

app.post('/account/update-name', requireUser, (req, res) => {
  const { name } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!name) {
    return res.redirect('/account?error=name_required');
  }

  db.run("UPDATE users SET name = ? WHERE id = ?", [name, userId], (err) => {
    if (err) {
      console.error(err);
      return res.redirect('/account?error=update_failed');
    }
    req.session.user.name = name;
    res.redirect('/account?success=name_updated');
  });
});

// Change Email - Step 1: Request OTP
app.get('/account/change-email', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تغيير البريد الإلكتروني' : 'Change Email';
  res.render('change-email', { title, lang, user: req.session.user, error: null });
});

app.post('/account/change-email', requireUser, (req, res) => {
  const { new_email } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const clientIP = getClientIP(req);

  if (!new_email || !new_email.trim()) {
    const error = lang === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required';
    return res.render('change-email', { title: lang === 'ar' ? 'تغيير البريد الإلكتروني' : 'Change Email', lang, user: req.session.user, error });
  }

  const trimmedEmail = new_email.trim().toLowerCase();

  // Check if email already exists
  db.get("SELECT id FROM users WHERE email = ?", [trimmedEmail], (err, existing) => {
    if (existing) {
      const error = lang === 'ar' ? 'البريد الإلكتروني مستخدم بالفعل' : 'Email already exists';
      return res.render('change-email', { title: lang === 'ar' ? 'تغيير البريد الإلكتروني' : 'Change Email', lang, user: req.session.user, error });
    }

    // Rate limit check
    checkRateLimit(clientIP, '/account/change-email', 3, 1, (allowed) => {
      if (!allowed) {
        const error = lang === 'ar' ? 'تم تجاوز الحد الأقصى. يرجى المحاولة لاحقاً.' : 'Rate limit exceeded. Please try again later.';
        return res.render('change-email', { title: lang === 'ar' ? 'تغيير البريد الإلكتروني' : 'Change Email', lang, user: req.session.user, error });
      }

      // Check OTP cooldown
      canResendOTP(trimmedEmail, 'change_email', (canResend) => {
        if (!canResend) {
          const error = lang === 'ar' ? 'يرجى الانتظار قبل إعادة المحاولة' : 'Please wait before retrying';
          return res.render('change-email', { title: lang === 'ar' ? 'تغيير البريد الإلكتروني' : 'Change Email', lang, user: req.session.user, error });
        }

        createOTPRequest(userId, trimmedEmail, 'change_email', (err, otpData) => {
          if (err) {
            console.error('Error creating OTP:', err);
            const error = lang === 'ar' ? 'فشل إنشاء كود التحقق' : 'Failed to create OTP';
            return res.render('change-email', { title: lang === 'ar' ? 'تغيير البريد الإلكتروني' : 'Change Email', lang, user: req.session.user, error });
          }

          req.session.pendingEmailChange = { email: trimmedEmail, otpId: otpData.id };

          const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز تغيير البريد الإلكتروني' : 'Gaming Zone | Email Change Code';
          const emailText = lang === 'ar'
            ? `كود تغيير البريد الإلكتروني هو: ${otpData.code}`
            : `Your email change code is: ${otpData.code}`;
          const emailHtml = buildOtpEmailHtml('change_email', otpData.code, lang);

          sendEmail(trimmedEmail, emailSubject, emailText, emailHtml).then((sent) => {
            if (!sent) {
              console.log('⚠️  OTP created but email not sent. Code stored in database.');
            }
          });

          res.redirect('/account/verify-email-otp');
        });
      });
    });
  });
});

// Change Email - Step 2: Verify OTP
app.get('/account/verify-email-otp', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'التحقق من تغيير البريد الإلكتروني' : 'Verify Email Change';

  if (!req.session.pendingEmailChange) {
    return res.redirect('/account/change-email?error=no_pending_change');
  }

  res.render('verify-email-otp', {
    title,
    lang,
    pendingEmail: req.session.pendingEmailChange.email,
    error: null
  });
});

app.post('/account/verify-email-otp', requireUser, (req, res) => {
  const { otp } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!req.session.pendingEmailChange) {
    return res.redirect('/account/change-email?error=no_pending_change');
  }

  const pending = req.session.pendingEmailChange;
  const newEmail = pending.email;

  if (!otp || otp.trim().length !== 6) {
    const error = lang === 'ar' ? 'يرجى إدخال كود التحقق (6 أرقام)' : 'Please enter a valid 6-digit code';
    return res.render('verify-email-otp', {
      title: lang === 'ar' ? 'التحقق من تغيير البريد الإلكتروني' : 'Verify Email Change',
      lang,
      pendingEmail: newEmail,
      error
    });
  }

  // Verify OTP
  verifyOTP(newEmail, 'change_email', otp.trim(), (valid, errorMsg) => {
    if (!valid) {
      let error;
      if (errorMsg === 'Invalid OTP code') {
        error = lang === 'ar' ? 'كود التحقق غير صحيح' : 'Invalid OTP code';
      } else if (errorMsg === 'Maximum attempts exceeded') {
        error = lang === 'ar' ? 'تم تجاوز الحد الأقصى للمحاولات' : 'Maximum attempts exceeded';
      } else {
        error = lang === 'ar' ? 'كود التحقق منتهي الصلاحية' : 'OTP expired';
      }
      return res.render('verify-email-otp', {
        title: lang === 'ar' ? 'التحقق من تغيير البريد الإلكتروني' : 'Verify Email Change',
        lang,
        pendingEmail: newEmail,
        error
      });
    }

    // OTP verified, update email
    db.run("UPDATE users SET email = ? WHERE id = ?", [newEmail, userId], (err) => {
      if (err) {
        console.error(err);
        const error = lang === 'ar' ? 'فشل تحديث البريد الإلكتروني' : 'Failed to update email';
        return res.render('verify-email-otp', {
          title: lang === 'ar' ? 'التحقق من تغيير البريد الإلكتروني' : 'Verify Email Change',
          lang,
          pendingEmail: newEmail,
          error
        });
      }
      req.session.user.email = newEmail;
      delete req.session.pendingEmailChange;
      res.redirect('/account?success=email_updated');
    });
  });
});

app.post('/account/resend-email-otp', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!req.session.pendingEmailChange) {
    return res.redirect('/account/change-email?error=no_pending_change');
  }

  const newEmail = req.session.pendingEmailChange.email;

  canResendOTP(newEmail, 'change_email', (canResend) => {
    if (!canResend) {
      return res.redirect('/account/verify-email-otp?error=cooldown');
    }

    createOTPRequest(userId, newEmail, 'change_email', (err, otpData) => {
      if (err) {
        console.error('Error creating OTP:', err);
        return res.redirect('/account/verify-email-otp?error=otp_failed');
      }

      const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز تغيير البريد الإلكتروني' : 'Gaming Zone | Email Change Code';
      const emailText = lang === 'ar'
        ? `كود تغيير البريد الإلكتروني هو: ${otpData.code}`
        : `Your email change code is: ${otpData.code}`;
      const emailHtml = buildOtpEmailHtml('change_email', otpData.code, lang);

      sendEmail(newEmail, emailSubject, emailText, emailHtml).then((sent) => {
        if (!sent) {
          console.log('⚠️  OTP created but email not sent.');
        }
      });

      res.redirect('/account/verify-email-otp?resent=1');
    });
  });
});

// Change Password - Step 1: Request OTP
app.get('/account/change-password', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password';
  res.render('change-password', { title, lang, user: req.session.user, error: null });
});

app.post('/account/change-password', requireUser, (req, res) => {
  const { new_password } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const clientIP = getClientIP(req);

  if (!new_password || new_password.length < 6) {
    const error = lang === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters';
    return res.render('change-password', { title: lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password', lang, user: req.session.user, error });
  }

  // Get user email for OTP
  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      const error = lang === 'ar' ? 'المستخدم غير موجود' : 'User not found';
      return res.render('change-password', { title: lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password', lang, user: req.session.user, error });
    }

    // Rate limit check
    checkRateLimit(clientIP, '/account/change-password', 3, 1, (allowed) => {
      if (!allowed) {
        const error = lang === 'ar' ? 'تم تجاوز الحد الأقصى. يرجى المحاولة لاحقاً.' : 'Rate limit exceeded. Please try again later.';
        return res.render('change-password', { title: lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password', lang, user: req.session.user, error });
      }

      // Check OTP cooldown
      canResendOTP(user.email, 'change_password', (canResend) => {
        if (!canResend) {
          const error = lang === 'ar' ? 'يرجى الانتظار قبل إعادة المحاولة' : 'Please wait before retrying';
          return res.render('change-password', { title: lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password', lang, user: req.session.user, error });
        }

        createOTPRequest(userId, user.email, 'change_password', (err, otpData) => {
          if (err) {
            console.error('Error creating OTP:', err);
            const error = lang === 'ar' ? 'فشل إنشاء كود التحقق' : 'Failed to create OTP';
            return res.render('change-password', { title: lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password', lang, user: req.session.user, error });
          }

          req.session.pendingPasswordChange = { password: new_password, otpId: otpData.id };

          const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز تغيير كلمة المرور' : 'Gaming Zone | Password Change Code';
          const emailText = lang === 'ar'
            ? `كود تغيير كلمة المرور هو: ${otpData.code}`
            : `Your password change code is: ${otpData.code}`;
          const emailHtml = buildOtpEmailHtml('change_password', otpData.code, lang);

          sendEmail(user.email, emailSubject, emailText, emailHtml).then((sent) => {
            if (!sent) {
              console.log('⚠️  OTP created but email not sent.');
            }
          });

          res.redirect('/account/verify-password-otp');
        });
      });
    });
  });
});

// Change Password - Step 2: Verify OTP
app.get('/account/verify-password-otp', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change';

  if (!req.session.pendingPasswordChange) {
    return res.redirect('/account/change-password?error=no_pending_change');
  }

  res.render('verify-password-otp', {
    title,
    lang,
    error: null
  });
});

app.post('/account/verify-password-otp', requireUser, (req, res) => {
  const { otp, new_password } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!req.session.pendingPasswordChange) {
    return res.redirect('/account/change-password?error=no_pending_change');
  }

  if (!otp || otp.trim().length !== 6) {
    const error = lang === 'ar' ? 'يرجى إدخال كود التحقق (6 أرقام)' : 'Please enter a valid 6-digit code';
    return res.render('verify-password-otp', {
      title: lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change',
      lang,
      error
    });
  }

  if (!new_password || new_password.length < 6) {
    const error = lang === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters';
    return res.render('verify-password-otp', {
      title: lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change',
      lang,
      error
    });
  }

  const pending = req.session.pendingPasswordChange;
  const passwordToSet = new_password;

  // Get user email for OTP verification
  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      const error = lang === 'ar' ? 'المستخدم غير موجود' : 'User not found';
      return res.render('verify-password-otp', {
        title: lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change',
        lang,
        error
      });
    }

    // Verify OTP
    verifyOTP(user.email, 'change_password', otp.trim(), (valid, errorMsg) => {
      if (!valid) {
        let error;
        if (errorMsg === 'Invalid OTP code') {
          error = lang === 'ar' ? 'كود التحقق غير صحيح' : 'Invalid OTP code';
        } else if (errorMsg === 'Maximum attempts exceeded') {
          error = lang === 'ar' ? 'تم تجاوز الحد الأقصى للمحاولات' : 'Maximum attempts exceeded';
        } else {
          error = lang === 'ar' ? 'كود التحقق منتهي الصلاحية' : 'OTP expired';
        }
        return res.render('verify-password-otp', {
          title: lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change',
          lang,
          error
        });
      }

      // OTP verified, update password
      bcrypt.hash(passwordToSet, 10, (err, hash) => {
        if (err) {
          const error = lang === 'ar' ? 'خطأ في التشفير' : 'Encryption error';
          return res.render('verify-password-otp', {
            title: lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change',
            lang,
            error
          });
        }

        db.run("UPDATE users SET password_hash = ? WHERE id = ?", [hash, userId], (err) => {
          if (err) {
            console.error(err);
            const error = lang === 'ar' ? 'فشل تحديث كلمة المرور' : 'Failed to update password';
            return res.render('verify-password-otp', {
              title: lang === 'ar' ? 'التحقق من تغيير كلمة المرور' : 'Verify Password Change',
              lang,
              error
            });
          }
          delete req.session.pendingPasswordChange;
          res.redirect('/account?success=password_updated');
        });
      });
    });
  });
});

app.post('/account/resend-password-otp', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!req.session.pendingPasswordChange) {
    return res.redirect('/account/change-password?error=no_pending_change');
  }

  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      return res.redirect('/account/change-password?error=user_not_found');
    }

    canResendOTP(user.email, 'change_password', (canResend) => {
      if (!canResend) {
        return res.redirect('/account/verify-password-otp?error=cooldown');
      }

      createOTPRequest(userId, user.email, 'change_password', (err, otpData) => {
        if (err) {
          console.error('Error creating OTP:', err);
          return res.redirect('/account/verify-password-otp?error=otp_failed');
        }

        const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز تغيير كلمة المرور' : 'Gaming Zone | Password Change Code';
        const emailText = lang === 'ar'
          ? `كود تغيير كلمة المرور هو: ${otpData.code}`
          : `Your password change code is: ${otpData.code}`;
        const emailHtml = buildOtpEmailHtml('change_password', otpData.code, lang);

        sendEmail(user.email, emailSubject, emailText, emailHtml).then((sent) => {
          if (!sent) {
            console.log('⚠️  OTP created but email not sent.');
          }
        });

        res.redirect('/account/verify-password-otp?resent=1');
      });
    });
  });
});

// Change Phone - Step 1: Request OTP
app.get('/account/change-phone', requireUser, (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number';
  res.render('change-phone', { title, lang, user: req.session.user, error: null });
});

app.post('/account/change-phone', requireUser, (req, res) => {
  const { new_phone } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const clientIP = getClientIP(req);

  if (!new_phone || new_phone.trim() === '') {
    const error = lang === 'ar' ? 'رقم الهاتف مطلوب' : 'Phone number is required';
    return res.render('change-phone', { title: lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number', lang, user: req.session.user, error });
  }

  // Basic phone validation
  const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
  if (!phoneRegex.test(new_phone.trim())) {
    const error = lang === 'ar' ? 'رقم الهاتف غير صحيح' : 'Invalid phone number';
    return res.render('change-phone', { title: lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number', lang, user: req.session.user, error });
  }

  // Get user email for OTP
  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      const error = lang === 'ar' ? 'المستخدم غير موجود' : 'User not found';
      return res.render('change-phone', { title: lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number', lang, user: req.session.user, error });
    }

    // Rate limit check
    checkRateLimit(clientIP, '/account/change-phone', 3, 1, (allowed) => {
      if (!allowed) {
        const error = lang === 'ar' ? 'تم تجاوز الحد الأقصى. يرجى المحاولة لاحقاً.' : 'Rate limit exceeded. Please try again later.';
        return res.render('change-phone', { title: lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number', lang, user: req.session.user, error });
      }

      canResendOTP(user.email, 'change_phone', (canResend) => {
        if (!canResend) {
          const error = lang === 'ar' ? 'يرجى الانتظار قبل إعادة المحاولة' : 'Please wait before retrying';
          return res.render('change-phone', { title: lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number', lang, user: req.session.user, error });
        }

        createOTPRequest(userId, user.email, 'change_phone', (err, otpData) => {
          if (err) {
            console.error('Error creating OTP:', err);
            const error = lang === 'ar' ? 'فشل إنشاء كود التحقق' : 'Failed to create OTP';
            return res.render('change-phone', { title: lang === 'ar' ? 'تغيير رقم الهاتف' : 'Change Phone Number', lang, user: req.session.user, error });
          }

          req.session.pendingPhoneChange = { phone: new_phone.trim(), otpId: otpData.id };

          const emailSubject = lang === 'ar' ? 'Gaming Zone | رمز تحديث رقم الهاتف' : 'Gaming Zone | Phone Number Update Code';
          const emailText = lang === 'ar'
            ? `كود تحديث رقم الهاتف هو: ${otpData.code}`
            : `Your phone number update code is: ${otpData.code}`;
          const emailHtml = buildOtpEmailHtml('change_phone', otpData.code, lang);

          sendEmail(user.email, emailSubject, emailText, emailHtml).then((sent) => {
            if (!sent) {
              console.log('⚠️  OTP created but email not sent.');
            }
          });

          res.redirect('/account/verify-phone-otp');
        });
      });
    });
  });
});

app.post('/account/confirm-phone-change', requireUser, (req, res) => {
  const { otp } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!req.session.pendingPhoneChange) {
    return res.redirect('/account?error=no_pending_change');
  }

  const pending = req.session.pendingPhoneChange;
  const newPhone = pending.phone;

  // Get user email for OTP verification
  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      return res.redirect('/account?error=user_not_found');
    }

    // Verify OTP using new system
    verifyOTP(user.email, 'change_phone', otp, (valid, errorMsg) => {
      if (!valid) {
        const error = errorMsg === 'Invalid OTP code' ? 'invalid_otp' :
          errorMsg === 'Maximum attempts exceeded' ? 'max_attempts' : 'otp_expired';
        return res.redirect(`/account?error=${error}`);
      }

      // OTP verified, update phone
      db.run("UPDATE users SET phone = ? WHERE id = ?", [newPhone, userId], (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/account?error=update_failed');
        }
        delete req.session.pendingPhoneChange;
        res.redirect('/account?success=phone_updated');
      });
    });
  });
});

app.post('/account/confirm-password-change', requireUser, (req, res) => {
  const { otp, new_password } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!req.session.pendingPasswordChange) {
    return res.redirect('/account?error=no_pending_change');
  }

  const pending = req.session.pendingPasswordChange;
  const newPassword = new_password || pending.password;

  if (!newPassword || newPassword.length < 8) {
    return res.redirect('/account?error=password_too_short');
  }

  // Get user email for OTP verification
  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      return res.redirect('/account?error=user_not_found');
    }

    // Verify OTP using new system
    verifyOTP(user.email, 'change_password', otp, (valid, errorMsg) => {
      if (!valid) {
        const error = errorMsg === 'Invalid OTP code' ? 'invalid_otp' :
          errorMsg === 'Maximum attempts exceeded' ? 'max_attempts' : 'otp_expired';
        return res.redirect(`/account?error=${error}`);
      }

      // OTP verified, update password
      bcrypt.hash(newPassword, 10, (err, hash) => {
        if (err) {
          return res.redirect('/account?error=encryption_error');
        }

        db.run("UPDATE users SET password_hash = ? WHERE id = ?", [hash, userId], (err) => {
          if (err) {
            console.error(err);
            return res.redirect('/account?error=update_failed');
          }
          delete req.session.pendingPasswordChange;
          res.redirect('/account?success=password_updated');
        });
      });
    });
  });
});

// Preferences route
app.post('/account/preferences', requireUser, (req, res) => {
  console.log('[ROUTE] POST /account/preferences hit');
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  const { preferred_lang, email_marketing, email_security, email_orders } = req.body;

  const updates = [];
  const params = [];

  if (preferred_lang && ['ar', 'en'].includes(preferred_lang)) {
    updates.push('preferred_lang = ?');
    params.push(preferred_lang);
  }

  if (email_marketing !== undefined) {
    updates.push('email_marketing = ?');
    params.push(email_marketing === '1' || email_marketing === 1 ? 1 : 0);
  }

  if (email_security !== undefined) {
    updates.push('email_security = ?');
    params.push(email_security === '1' || email_security === 1 ? 1 : 0);
  }

  if (email_orders !== undefined) {
    updates.push('email_orders = ?');
    params.push(email_orders === '1' || email_orders === 1 ? 1 : 0);
  }

  if (updates.length === 0) {
    return res.redirect('/account');
  }

  params.push(userId);
  const query = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;

  db.run(query, params, (err) => {
    if (err) {
      console.error(err);
      return res.redirect('/account?error=update_failed');
    }

    // Update session language if preferred_lang changed
    if (preferred_lang) {
      req.session.lang = preferred_lang;
    }

    res.redirect('/account?success=preferences_updated');
  });
});

// 2FA toggle route
app.post('/account/toggle-2fa', requireUser, (req, res) => {
  console.log('[ROUTE] POST /account/toggle-2fa hit');
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';
  // Checkbox sends 'on' when checked, or we check the current state
  const enabled = req.body.enabled === 'on' || req.body.enabled === 'true' || req.body.enabled === true;

  db.run("UPDATE users SET twofa_enabled = ? WHERE id = ?", [enabled ? 1 : 0, userId], (err) => {
    if (err) {
      console.error(err);
      return res.redirect('/account?error=update_failed');
    }
    res.redirect(`/account?success=${enabled ? '2fa_enabled' : '2fa_disabled'}`);
  });
});

// Logout all devices route
app.post('/account/logout-all', requireUser, (req, res) => {
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  // For now, just destroy current session
  // In a production system with session store, you'd invalidate all sessions for this user
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.redirect('/account?error=logout_failed');
    }
    res.redirect('/login?success=logged_out_all');
  });
});

// Wallet page
app.get('/wallet', requireUser, (req, res) => {
  console.log('[ROUTE] GET /wallet hit');
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  db.get("SELECT store_credit FROM users WHERE id = ?", [userId], (err, user) => {
    if (err || !user) {
      return res.redirect('/account');
    }

    const balance = user.store_credit || 0;

    // Get transaction history (last 50)
    db.all(`SELECT * FROM wallet_transactions 
            WHERE user_id = ? 
            ORDER BY created_at DESC 
            LIMIT 50`, [userId], (err, transactions) => {
      if (err) transactions = [];

      const title = lang === 'ar' ? 'محفظة الرصيد' : 'Store Credit Wallet';
      res.render('wallet', { title, balance, transactions, lang });
    });
  });
});

// Admin wallet management routes
app.post('/admin/users/:id/wallet/add', requireAdmin, (req, res) => {
  const targetUserId = parseInt(req.params.id);
  const { amount, note } = req.body;
  const adminId = req.session.adminId;
  const adminRole = req.session.adminRole;
  const lang = req.session.lang || 'ar';

  console.log('[WALLET_ADD] userId:', targetUserId, 'amount:', amount, 'adminId:', adminId, 'adminRole:', adminRole);

  // Check if admin is superadmin
  if (adminRole !== 'superadmin') {
    console.error('[WALLET_ADD] Access denied - not superadmin. Role:', adminRole);
    return res.status(403).json({ error: 'Access denied' });
  }

  if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
    console.error('[WALLET_ADD] Invalid amount:', amount);
    return res.status(400).json({ error: 'Invalid amount' });
  }

  if (!adminId) {
    console.error('[WALLET_ADD] No adminId in session');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const creditAmount = parseFloat(amount);

  db.serialize(() => {
    db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) + ? WHERE id = ?",
      [creditAmount, targetUserId], function (err) {
        if (err) {
          console.error('[WALLET_ADD] Database error:', err);
          return res.status(500).json({ error: 'Failed to add credit' });
        }

        // Log transaction
        db.run(`INSERT INTO wallet_transactions (user_id, amount, type, ref, note) 
                VALUES (?, ?, ?, ?, ?)`,
          [targetUserId, creditAmount, 'adjustment', `admin_${adminId}`,
            note || `Admin adjustment: +${creditAmount} JD`], (err) => {
              if (err) console.error('[WALLET_ADD] Failed to log wallet transaction:', err);
            });

        console.log('[WALLET_ADD] Success - added', creditAmount, 'to user', targetUserId);
        res.json({ success: true, message: 'Credit added successfully' });
      });
  });
});

app.post('/admin/users/:id/wallet/deduct', requireAdmin, (req, res) => {
  const targetUserId = parseInt(req.params.id);
  const { amount, note } = req.body;
  const adminId = req.session.adminId;
  const adminRole = req.session.adminRole;
  const lang = req.session.lang || 'ar';

  console.log('[WALLET_DEDUCT] userId:', targetUserId, 'amount:', amount, 'adminId:', adminId, 'adminRole:', adminRole);

  // Check if admin is superadmin
  if (adminRole !== 'superadmin') {
    console.error('[WALLET_DEDUCT] Access denied - not superadmin. Role:', adminRole);
    return res.status(403).json({ error: 'Access denied' });
  }

  if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  const deductAmount = parseFloat(amount);

  db.serialize(() => {
    // Check current balance
    db.get("SELECT store_credit FROM users WHERE id = ?", [targetUserId], (err, user) => {
      if (err || !user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const currentBalance = user.store_credit || 0;
      if (currentBalance < deductAmount) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) - ? WHERE id = ?",
        [deductAmount, targetUserId], (err) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to deduct credit' });
          }

          // Log transaction
          db.run(`INSERT INTO wallet_transactions (user_id, amount, type, ref, note) 
                  VALUES (?, ?, ?, ?, ?)`,
            [targetUserId, -deductAmount, 'adjustment', `admin_${adminId}`,
              note || `Admin adjustment: -${deductAmount} JD`], (err) => {
                if (err) console.error('Failed to log wallet transaction:', err);
              });

          res.json({ success: true, message: 'Credit deducted successfully' });
        });
    });
  });
});

app.get('/support', (req, res) => {
  const lang = req.session.lang || 'ar';
  const userId = req.session.user?.id;
  const activeTab = req.query.tab || 'tickets';
  const success = req.query.success || null;
  const error = req.query.error || null;

  // If logged in, show user's tickets with message counts, otherwise show empty list
  if (userId) {
    db.all(`SELECT t.*, 
            (SELECT COUNT(*) FROM ticket_messages WHERE ticket_id = t.id) as message_count,
            (SELECT message FROM ticket_messages WHERE ticket_id = t.id ORDER BY created_at ASC LIMIT 1) as first_message
            FROM tickets t 
            WHERE t.user_id = ? 
            ORDER BY t.created_at DESC`,
      [userId],
      (err, tickets) => {
        if (err) {
          console.error(err);
          tickets = [];
        }
        // Get messages for each ticket efficiently
        if (tickets && tickets.length > 0) {
          const ticketIds = tickets.map(t => t.id);
          const placeholders = ticketIds.map(() => '?').join(',');

          db.all(`SELECT * FROM ticket_messages WHERE ticket_id IN (${placeholders}) ORDER BY created_at ASC`, ticketIds, (err, messages) => {
            if (!err && messages) {
              tickets.forEach(ticket => {
                ticket.messages = messages.filter(m => m.ticket_id === ticket.id) || [];
              });
            } else {
              tickets.forEach(ticket => { ticket.messages = []; });
            }
            const title = lang === 'ar' ? 'الدعم' : 'Support';
            res.render('support', { title, tickets, error, success, user: req.session.user, activeTab });
          });
        } else {
          const title = lang === 'ar' ? 'الدعم' : 'Support';
          res.render('support', { title, tickets: [], error, success, user: req.session.user, activeTab });
        }
      }
    );
  } else {
    const title = lang === 'ar' ? 'الدعم' : 'Support';
    res.render('support', { title, tickets: [], error, success, user: null, activeTab });
  }
});

app.post('/support/ticket', (req, res) => {
  const { subject, message, email } = req.body;
  const userId = req.session.user?.id;
  const lang = req.session.lang || 'ar';

  if (!subject || !message) {
    const error = lang === 'ar' ? 'الموضوع والرسالة مطلوبان' : 'Subject and message are required';
    const title = lang === 'ar' ? 'الدعم' : 'Support';
    return res.render('support', { title, tickets: [], error, user: req.session.user || null, activeTab: 'tickets' });
  }

  // If not logged in, email is required
  if (!userId && !email) {
    const error = lang === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter your email';
    const title = lang === 'ar' ? 'الدعم' : 'Support';
    return res.render('support', { title, tickets: [], error, user: null, activeTab: 'tickets' });
  }

  // Create ticket
  db.run("INSERT INTO tickets (user_id, email, subject, status) VALUES (?, ?, ?, ?)",
    [userId || null, email || null, subject, 'Open'],
    function (err) {
      if (err) {
        console.error(err);
        const error = lang === 'ar' ? 'خطأ في إرسال التذكرة' : 'Error sending ticket';
        const title = lang === 'ar' ? 'الدعم' : 'Support';
        return res.render('support', { title, tickets: [], error, user: req.session.user || null, activeTab: 'tickets' });
      }

      const ticketId = this.lastID;

      // Create first message
      db.run("INSERT INTO ticket_messages (ticket_id, sender_type, sender_id, message) VALUES (?, ?, ?, ?)",
        [ticketId, 'user', userId || null, message],
        (err) => {
          if (err) {
            console.error('Error creating ticket message:', err);
          }
          res.redirect('/support?success=ticket_created&tab=tickets');
        }
      );
    }
  );
});

// User reply to ticket
app.post('/support/ticket/:id/reply', requireUser, (req, res) => {
  const ticketId = req.params.id;
  const { message } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  if (!message || !message.trim()) {
    return res.redirect(`/support?tab=tickets&error=empty_message`);
  }

  // Verify ticket belongs to user
  db.get("SELECT id FROM tickets WHERE id = ? AND user_id = ?", [ticketId, userId], (err, ticket) => {
    if (err || !ticket) {
      return res.redirect('/support?tab=tickets&error=ticket_not_found');
    }

    // Add message
    db.run("INSERT INTO ticket_messages (ticket_id, sender_type, sender_id, message) VALUES (?, ?, ?, ?)",
      [ticketId, 'user', userId, message.trim()],
      (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/support?tab=tickets&error=reply_failed');
        }

        // Update ticket status back to 'Open' if it was 'In Progress' or 'Closed'?
        // Usually, a user reply re-opens it if closed or keeps it active.
        db.run("UPDATE tickets SET status = 'Open' WHERE id = ? AND status != 'Open'", [ticketId]);

        res.redirect('/support?success=reply_sent&tab=tickets');
      }
    );
  });
});

// Email request route
app.post('/support/email-request', (req, res) => {
  const { email, subject, inquiry } = req.body;
  const lang = req.session.lang || 'ar';

  if (!email || !subject || !inquiry) {
    const error = lang === 'ar' ? 'جميع الحقول مطلوبة' : 'All fields are required';
    const title = lang === 'ar' ? 'الدعم' : 'Support';
    return res.render('support', { title, tickets: [], error, user: req.session.user || null, activeTab: 'email' });
  }

  // Create email request
  db.run("INSERT INTO email_requests (email, subject, inquiry, status) VALUES (?, ?, ?, ?)",
    [email, subject, inquiry, 'Pending'],
    (err) => {
      if (err) {
        console.error(err);
        const error = lang === 'ar' ? 'خطأ في إرسال الطلب' : 'Error sending request';
        const title = lang === 'ar' ? 'الدعم' : 'Support';
        return res.render('support', { title, tickets: [], error, user: req.session.user || null, activeTab: 'email' });
      }
      res.redirect('/support?success=email_request_sent&tab=email');
    }
  );
});

// Policy pages routes
app.get('/policy/:slug', (req, res) => {
  const slug = req.params.slug;
  const lang = req.session.lang || 'ar';

  db.get("SELECT * FROM policies WHERE slug = ? AND active = 1", [slug], (err, policy) => {
    if (err || !policy) {
      return res.redirect('/');
    }

    const title = lang === 'ar' ? policy.title_ar : policy.title_en;
    const content = lang === 'ar' ? policy.content_ar : policy.content_en;

    res.render('policy', {
      title: `${title} - Gaming Zone`,
      policy,
      content,
      lang,
      user: req.session.user || null
    });
  });
});

app.get('/about', (req, res) => {
  db.get("SELECT * FROM pages WHERE slug = ?", ['about'], (err, page) => {
    if (err || !page) {
      page = {
        title_ar: 'من نحن',
        title_en: 'About Us',
        content_ar: 'مرحباً بكم في Gaming Zone',
        content_en: 'Welcome to Gaming Zone'
      };
    }
    const lang = req.session.lang || 'ar';
    const title = lang === 'ar' ? page.title_ar : page.title_en;
    res.render('about', { title, page, lang });
  });
});

// POST /products/:id/review - Submit or update review
app.post('/products/:id/review', requireUser, (req, res) => {
  const productId = parseInt(req.params.id);
  const { rating, comment } = req.body;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  // Validate rating
  const ratingNum = parseInt(rating);
  if (!rating || ratingNum < 1 || ratingNum > 5) {
    const error = lang === 'ar'
      ? 'التقييم يجب أن يكون بين 1 و 5 نجوم.'
      : 'Rating must be between 1 and 5 stars.';
    return res.redirect(`/product/${productId}?error=${encodeURIComponent(error)}`);
  }

  // Check eligibility: Find a delivered order for this user that includes this product
  // Check ALL orders to find any delivered one (more flexible status matching)
  db.all(`SELECT id, status FROM orders 
          WHERE user_id = ? AND product_id = ?
          ORDER BY id DESC`,
    [userId, productId],
    (err, orders) => {
      if (err) {
        console.error('Error checking eligibility:', err);
        const error = lang === 'ar'
          ? 'حدث خطأ أثناء التحقق من الأهلية.'
          : 'An error occurred while checking eligibility.';
        return res.redirect(`/product/${productId}?error=${encodeURIComponent(error)}`);
      }

      // Check if any order has delivered status (case-insensitive, handle variations)
      let deliveredOrder = null;
      if (orders && orders.length > 0) {
        for (const order of orders) {
          const orderStatus = String(order.status || '').toLowerCase().trim();
          // Check for various forms of "delivered"
          const isDelivered = orderStatus === 'delivered' ||
            orderStatus === 'تم التسليم' ||
            orderStatus.includes('delivered') ||
            orderStatus.includes('تم التسليم');

          if (isDelivered) {
            deliveredOrder = order;
            break; // Found a delivered order, no need to check more
          }
        }
      }

      if (!deliveredOrder) {
        // User is not eligible - return 403 with friendly message
        console.log('[REVIEW POST] No delivered order found. All order statuses:', orders ? orders.map(o => o.status).join(', ') : 'none');
        const error = lang === 'ar'
          ? 'يمكنك التقييم فقط بعد استلام الطلب (تم التوصيل).'
          : 'You can rate only after your order is delivered.';
        return res.redirect(`/product/${productId}?error=${encodeURIComponent(error)}`);
      }

      const orderId = deliveredOrder.id;

      // Check if review already exists
      db.get("SELECT id FROM reviews WHERE user_id = ? AND product_id = ?",
        [userId, productId],
        (err, existing) => {
          if (err) {
            console.error('Error checking existing review:', err);
            const error = lang === 'ar'
              ? 'حدث خطأ أثناء حفظ التقييم.'
              : 'An error occurred while saving review.';
            return res.redirect(`/product/${productId}?error=${encodeURIComponent(error)}`);
          }

          if (existing) {
            // Update existing review
            db.run("UPDATE reviews SET rating = ?, comment = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?",
              [ratingNum, comment ? comment.trim() : null, userId, productId],
              (err) => {
                if (err) {
                  console.error('Error updating review:', err);
                  const error = lang === 'ar'
                    ? 'حدث خطأ أثناء تحديث التقييم.'
                    : 'An error occurred while updating review.';
                  return res.redirect(`/product/${productId}?error=${encodeURIComponent(error)}`);
                }
                const success = lang === 'ar'
                  ? 'تم تحديث التقييم بنجاح!'
                  : 'Review updated successfully!';
                res.redirect(`/product/${productId}?success=${encodeURIComponent(success)}`);
              }
            );
          } else {
            // Insert new review
            db.run("INSERT INTO reviews (user_id, product_id, order_id, rating, comment) VALUES (?, ?, ?, ?, ?)",
              [userId, productId, orderId, ratingNum, comment ? comment.trim() : null],
              (err) => {
                if (err) {
                  console.error('Error inserting review:', err);
                  const error = lang === 'ar'
                    ? 'حدث خطأ أثناء حفظ التقييم.'
                    : 'An error occurred while saving review.';
                  return res.redirect(`/product/${productId}?error=${encodeURIComponent(error)}`);
                }
                const success = lang === 'ar'
                  ? 'تم إرسال التقييم بنجاح!'
                  : 'Review submitted successfully!';
                res.redirect(`/product/${productId}?success=${encodeURIComponent(success)}`);
              }
            );
          }
        }
      );
    }
  );
});

// POST /reviews/:id/delete - Delete user's own review
app.post('/reviews/:id/delete', requireUser, (req, res) => {
  const reviewId = parseInt(req.params.id);
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  // Verify ownership
  db.get("SELECT product_id FROM reviews WHERE id = ? AND user_id = ?",
    [reviewId, userId],
    (err, review) => {
      if (err || !review) {
        const error = lang === 'ar'
          ? 'التقييم غير موجود أو غير مصرح لك بحذفه.'
          : 'Review not found or you are not authorized to delete it.';
        return res.redirect('/products?error=' + encodeURIComponent(error));
      }

      // Delete review
      db.run("DELETE FROM reviews WHERE id = ? AND user_id = ?",
        [reviewId, userId],
        (err) => {
          if (err) {
            console.error('Error deleting review:', err);
            const error = lang === 'ar'
              ? 'حدث خطأ أثناء حذف التقييم.'
              : 'An error occurred while deleting review.';
            return res.redirect(`/product/${review.product_id}?error=${encodeURIComponent(error)}`);
          }

          const success = lang === 'ar'
            ? 'تم حذف التقييم بنجاح.'
            : 'Review deleted successfully.';
          res.redirect(`/product/${review.product_id}?success=${encodeURIComponent(success)}`);
        }
      );
    }
  );
});

// Admin routes
app.get('/admin/login', (req, res) => {
  if (req.session.adminId) {
    return res.redirect('/admin');
  }
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'دخول الأدمن' : 'Admin Login';
  res.render('admin-login', { title, error: null, lang, layout: false });
});

app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  const lang = req.session.lang || 'ar';

  if (!username || !password) {
    const error = lang === 'ar' ? 'اسم المستخدم وكلمة المرور مطلوبان' : 'Username and password are required';
    const title = lang === 'ar' ? 'دخول الأدمن' : 'Admin Login';
    return res.render('admin-login', { title, error, lang, layout: false });
  }

  db.get("SELECT * FROM admin_users WHERE username = ? AND is_active = 1", [username], (err, admin) => {
    if (err || !admin) {
      const error = lang === 'ar' ? 'اسم المستخدم أو كلمة المرور غير صحيحة' : 'Invalid username or password';
      const title = lang === 'ar' ? 'دخول الأدمن' : 'Admin Login';
      return res.render('admin-login', { title, error, lang, layout: false });
    }

    bcrypt.compare(password, admin.password_hash, (err, match) => {
      if (err || !match) {
        const error = lang === 'ar' ? 'اسم المستخدم أو كلمة المرور غير صحيحة' : 'Invalid username or password';
        const title = lang === 'ar' ? 'دخول الأدمن' : 'Admin Login';
        return res.render('admin-login', { title, error, lang, layout: false });
      }

      req.session.adminId = admin.id;
      req.session.adminRole = admin.role;
      res.redirect('/admin');
    });
  });
});

app.get('/admin/logout', (req, res) => {
  req.session.adminId = null;
  req.session.adminRole = null;
  res.redirect('/admin/login');
});

app.get('/admin', requireAdmin, (req, res) => {
  const view = req.query.view || 'orders';
  const search = req.query.q || '';
  const statusFilter = req.query.status || '';
  const paymentFilter = req.query.payment_status || '';
  const lang = req.session.lang || 'ar';
  const adminRole = req.session.adminRole || 'support';

  // Make adminRole and lang available to ALL templates automatically
  res.locals.adminRole = adminRole;
  res.locals.lang = lang;

  // Pagination parameters
  const page = parseInt(req.query.page) || 1;
  const limit = 50;
  const offset = (page - 1) * limit;

  // Helper to run query as promise
  const queryPromise = (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) resolve({ count: 0 }); // Fallback on error
        else resolve(row);
      });
    });
  };

  // Get stats for dashboard in parallel
  Promise.all([
    queryPromise("SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = DATE('now')"),
    queryPromise("SELECT COUNT(*) as count FROM orders WHERE payment_status = 'Proof Submitted'"),
    queryPromise("SELECT COUNT(*) as count FROM tickets WHERE status = 'Open'"),
    queryPromise("SELECT COUNT(*) as count FROM products WHERE active = 1")
  ]).then(([todayOrders, pendingProof, openTickets, activeProducts]) => {
    const stats = {
      todayOrders: todayOrders?.count || 0,
      pendingProof: pendingProof?.count || 0,
      openTickets: openTickets?.count || 0,
      activeProducts: activeProducts?.count || 0
    };

    if (view === 'products') {
      hasPermission(req, 'can_manage_products', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        let query = "SELECT * FROM products WHERE (parent_id IS NULL OR parent_id = 0) AND (is_variation = 0 OR is_variation IS NULL) AND 1=1";
        let params = [];

        if (search) {
          query += " AND (name_ar LIKE ? OR name_en LIKE ? OR COALESCE(name, '') LIKE ?)";
          const searchPattern = `%${search}%`;
          params.push(searchPattern, searchPattern, searchPattern);
        }

        query += " ORDER BY display_order ASC, id DESC LIMIT ? OFFSET ?";
        params.push(limit, offset);

        db.all(query, params, (err, products) => {
          if (err) {
            console.error(err);
            products = [];
          }

          console.log(`[ADMIN] View: products | Found: ${products.length} products | Query: ${query}`);
          db.all("SELECT * FROM products WHERE is_variation = 1", [], (err, variations) => {
            if (err) {
              console.error("Error fetching variations:", err);
              variations = [];
            }

            // Map variations to their parent products
            const variationsMap = {};
            variations.forEach(v => {
              if (!variationsMap[v.parent_id]) {
                variationsMap[v.parent_id] = [];
              }
              variationsMap[v.parent_id].push(v);
            });

            // Attach variations to parent products
            products.forEach(p => {
              p.variations = variationsMap[p.id] || [];
            });

            const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Staff Analytics | Gaming Zone';
            res.render('admin-dashboard', {
              title, view: 'products', products, orders: [], tickets: [], discounts: [],
              stats, search, statusFilter: '', paymentFilter: '', lang, currentPage: page
            });
          });
        });
      });
    } else if (view === 'product-add') {
      hasPermission(req, 'can_manage_products', (hasPerm) => {
        if (!hasPerm) return res.status(403).send('Access denied');
        db.all("SELECT id, name_en, name_ar FROM products WHERE is_variation = 0 OR is_variation IS NULL", [], (err, parentProducts) => {
          const title = lang === 'ar' ? 'إضافة منتج | Gaming Zone' : 'Add Product | Gaming Zone';
          res.render('admin-dashboard', {
            title, view: 'product-add', products: [], parentProducts: parentProducts || [], orders: [], tickets: [], discounts: [],
            stats, search: '', statusFilter: '', paymentFilter: '', lang, currentPage: page
          });
        });
      });
    } else if (view === 'product-edit') {
      hasPermission(req, 'can_manage_products', (hasPerm) => {
        if (!hasPerm) return res.status(403).send('Access denied');
        const productId = req.query.id;
        if (!productId) return res.redirect('/admin?view=products');

        db.get("SELECT * FROM products WHERE id = ?", [productId], (err, product) => {
          if (err || !product) {
            return res.redirect('/admin?view=products&error=Product+not+found');
          }
          db.all("SELECT * FROM products WHERE parent_id = ? AND is_variation = 1", [productId], (err, variations) => {
            product.variations = variations || [];
            db.all("SELECT id, name_en, name_ar FROM products WHERE is_variation = 0 OR is_variation IS NULL AND id != ?", [productId], (err, parentProducts) => {
              const title = lang === 'ar' ? 'تعديل منتج | Gaming Zone' : 'Edit Product | Gaming Zone';
              res.render('admin-dashboard', {
                title, view: 'product-edit', product, parentProducts: parentProducts || [], products: [product], orders: [], tickets: [], discounts: [],
                stats, search: '', statusFilter: '', paymentFilter: '', lang, currentPage: page
              });
            });
          });
        });
      });
    } else if (view === 'payment-methods') {
      hasPermission(req, 'can_manage_orders', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all("SELECT * FROM payment_methods ORDER BY display_order ASC, id ASC", [], (err, paymentMethods) => {
          if (err) {
            console.error(err);
            paymentMethods = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          const success = req.query.success || null;
          const error = req.query.error || null;
          res.render('admin-dashboard', {
            title, view: 'payment-methods', paymentMethods: paymentMethods || [], orders: [], products: [], tickets: [], discounts: [],
            stats, search: '', statusFilter: '', paymentFilter: '', success, error, lang
          });
        });
      });
    } else if (view === 'slideshow') {
      console.log('[ADMIN] Rendering slideshow view');
      hasPermission(req, 'can_manage_products', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all("SELECT * FROM slideshow ORDER BY display_order ASC, id ASC", [], (err, slideshow) => {
          if (err) {
            console.error(err);
            slideshow = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          const success = req.query.success || null;
          const error = req.query.error || null;
          res.render('admin-dashboard', {
            title, view: 'slideshow', slideshow: slideshow || [], orders: [], products: [], tickets: [], discounts: [],
            stats, search: '', statusFilter: '', paymentFilter: '', success, error, lang
          });
        });
      });
    } else if (view === 'discounts') {
      hasPermission(req, 'can_manage_discounts', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all(`
          SELECT d.*, p.name_en as product_name_en, p.name_ar as product_name_ar 
          FROM discounts d 
          LEFT JOIN products p ON d.product_id = p.id 
          ORDER BY d.created_at DESC
        `, [], (err, discounts) => {
          if (err) {
            console.error(err);
            discounts = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          res.render('admin-dashboard', {
            title, view: 'discounts', discounts, orders: [], products: [], tickets: [],
            stats, search: '', statusFilter: '', paymentFilter: '', lang
          });
        });
      });
    } else if (view === 'promo-codes') {
      if (req.session.adminRole !== 'superadmin') {
        return res.status(403).send('Access denied');
      }
      // Get all active products for the dropdown
      db.all("SELECT id, name_ar, name_en FROM products WHERE active = 1 ORDER BY name_ar, name_en", [], (err, allProducts) => {
        if (err) {
          console.error(err);
          allProducts = [];
        }

        db.all("SELECT * FROM promo_codes ORDER BY createdAt DESC", [], (err, promoCodes) => {
          if (err) {
            console.error(err);
            promoCodes = [];
          }
          // Get products for free product promos
          const productIds = promoCodes.filter(p => p.productId).map(p => p.productId);
          if (productIds.length > 0) {
            const placeholders = productIds.map(() => '?').join(',');
            db.all(`SELECT id, name_ar, name_en FROM products WHERE id IN (${placeholders})`, productIds, (err, products) => {
              if (!err && products) {
                promoCodes.forEach(promo => {
                  if (promo.productId) {
                    promo.product = products.find(p => p.id === promo.productId);
                  }
                });
              }
              const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
              res.render('admin-dashboard', {
                title, view: 'promo-codes', promoCodes, orders: [], products: allProducts, tickets: [], discounts: [], users: [],
                stats, search: '', statusFilter: '', paymentFilter: '', lang, adminId: req.session.adminId
              });
            });
          } else {
            const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
            res.render('admin-dashboard', {
              title, view: 'promo-codes', promoCodes, orders: [], products: allProducts, tickets: [], discounts: [], users: [],
              stats, search: '', statusFilter: '', paymentFilter: '', lang, adminId: req.session.adminId
            });
          }
        });
      });
    } else if (view === 'tickets') {
      hasPermission(req, 'can_manage_tickets', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        let query = `SELECT t.*, 
                          u.name as user_name, 
                          u.email as user_email, 
                          COALESCE(u.email, t.email) as contact_email,
                          (SELECT COUNT(*) FROM ticket_messages WHERE ticket_id = t.id) as message_count
                          FROM tickets t 
                          LEFT JOIN users u ON t.user_id = u.id 
                          WHERE 1=1`;
        let params = [];

        if (statusFilter && ['Open', 'In Progress', 'Closed'].includes(statusFilter)) {
          query += " AND t.status = ?";
          params.push(statusFilter);
        }

        query += " ORDER BY t.created_at DESC LIMIT ? OFFSET ?";
        params.push(limit, offset);

        db.all(query, params, (err, tickets) => {
          if (err) {
            console.error(err);
            tickets = [];
          }

          // Get messages for each ticket efficiently (No N+1 query)
          if (tickets && tickets.length > 0) {
            const ticketIds = tickets.map(t => t.id);
            const placeholders = ticketIds.map(() => '?').join(',');

            db.all(`SELECT tm.*, 
                    CASE 
                      WHEN tm.sender_type = 'user' THEN u.name
                      WHEN tm.sender_type = 'admin' THEN au.username
                      ELSE 'Unknown'
                    END as sender_name
                    FROM ticket_messages tm
                    LEFT JOIN users u ON tm.sender_type = 'user' AND tm.sender_id = u.id
                    LEFT JOIN admin_users au ON tm.sender_type = 'admin' AND tm.sender_id = au.id
                    WHERE tm.ticket_id IN (${placeholders})
                    ORDER BY tm.created_at ASC`,
              ticketIds,
              (err, messages) => {
                if (!err && messages) {
                  // Map messages back to their respective tickets
                  tickets.forEach(ticket => {
                    ticket.messages = messages.filter(m => m.ticket_id === ticket.id) || [];
                  });
                } else {
                  tickets.forEach(ticket => { ticket.messages = []; });
                }

                const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
                const success = req.query.success || null;
                const error = req.query.error || null;
                const selectedTicket = req.query.ticket || null;
                res.render('admin-dashboard', {
                  title, view: 'tickets', tickets, orders: [], products: [], discounts: [],
                  stats, search: '', statusFilter, paymentFilter: '', success, error, selectedTicket, currentPage: page
                });
              }
            );
          } else {
            const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
            const success = req.query.success || null;
            const error = req.query.error || null;
            const selectedTicket = req.query.ticket || null;
            res.render('admin-dashboard', {
              title, view: 'tickets', tickets: [], orders: [], products: [], discounts: [],
              stats, search: '', statusFilter, paymentFilter: '', success, error, selectedTicket
            });
          }
        });
      });
    } else if (view === 'email-requests') {
      hasPermission(req, 'can_manage_tickets', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        let query = "SELECT * FROM email_requests WHERE 1=1";
        let params = [];

        if (statusFilter && ['Pending', 'Responded', 'Closed'].includes(statusFilter)) {
          query += " AND status = ?";
          params.push(statusFilter);
        }

        query += " ORDER BY created_at DESC";

        db.all(query, params, (err, emailRequests) => {
          if (err) {
            console.error(err);
            emailRequests = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          res.render('admin-dashboard', {
            title, view: 'email-requests', emailRequests, orders: [], products: [], tickets: [], discounts: [],
            stats, search: '', statusFilter, paymentFilter: '', currentPage: page
          });
        });
      });
    } else if (view === 'policies') {
      hasPermission(req, 'can_manage_pages', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all("SELECT * FROM policies ORDER BY id ASC", [], (err, policies) => {
          if (err) {
            console.error(err);
            policies = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          const success = req.query.success || null;
          const error = req.query.error || null;
          res.render('admin-dashboard', {
            title, view: 'policies', policies: policies || [],
            orders: [], products: [], tickets: [], discounts: [],
            stats, search: '', statusFilter: '', paymentFilter: '', success, error, lang
          });
        });
      });
    } else if (view === 'pages') {
      hasPermission(req, 'can_manage_pages', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.get("SELECT * FROM pages WHERE slug = ?", ['about'], (err, page) => {
          if (err || !page) {
            page = {
              title_ar: 'من نحن',
              title_en: 'About Us',
              content_ar: 'مرحباً بكم في Gaming Zone',
              content_en: 'Welcome to Gaming Zone'
            };
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          res.render('admin-dashboard', {
            title, view: 'pages', page, orders: [], products: [], tickets: [], discounts: [],
            stats, search: '', statusFilter: '', paymentFilter: ''
          });
        });
      });
    } else if (view === 'site-settings') {
      if (req.session.adminRole !== 'superadmin') {
        return res.status(403).send('Access denied');
      }
      db.all("SELECT * FROM site_settings", [], (err, rows) => {
        if (err) {
          console.error(err);
          rows = [];
        }
        const siteSettings = {};
        rows.forEach(row => {
          siteSettings[row.key] = row.value;
        });
        const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
        const success = req.query.success || null;
        const error = req.query.error || null;
        res.render('admin-dashboard', {
          title, view: 'site-settings', siteSettings,
          orders: [], products: [], tickets: [], discounts: [], users: [], adminUsers: [],
          stats, search: '', statusFilter: '', paymentFilter: '', lang, success, error
        });
      });
    } else if (view === 'faqs') {
      hasPermission(req, 'can_manage_pages', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all("SELECT * FROM faqs ORDER BY display_order ASC", [], (err, faqs) => {
          if (err) faqs = [];
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          res.render('admin-dashboard', {
            title, view: 'faqs', faqs, orders: [], products: [], tickets: [], discounts: [],
            stats, search: '', statusFilter: '', paymentFilter: ''
          });
        });
      });
    } else if (view === 'admin-users') {
      if (req.session.adminRole !== 'superadmin') {
        return res.status(403).send('Access denied');
      }
      db.all("SELECT * FROM admin_users ORDER BY created_at DESC", [], (err, adminUsers) => {
        if (err) {
          console.error(err);
          adminUsers = [];
        }
        const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
        res.render('admin-dashboard', {
          title, view: 'admin-users', adminUsers, orders: [], products: [], tickets: [], discounts: [], users: [],
          stats, search: '', statusFilter: '', paymentFilter: '', lang, adminId: req.session.adminId
        });
      });
    } else if (view === 'notifications') {
      if (req.session.adminRole !== 'superadmin') {
        return res.status(403).send('Access denied');
      }
      // Get notification audit log
      db.all("SELECT * FROM notification_logs ORDER BY created_at DESC LIMIT 50", [], (err, logs) => {
        if (err) logs = [];
        const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
        res.render('admin-dashboard', {
          title, view: 'notifications', notificationLogs: logs || [],
          orders: [], products: [], tickets: [], discounts: [], users: [], adminUsers: [],
          stats, search: '', statusFilter: '', paymentFilter: '', lang, adminId: req.session.adminId
        });
      });
    } else if (view === 'topups') {
      hasPermission(req, 'can_manage_orders', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all(`SELECT r.*, u.name as user_name, u.email as user_email 
                      FROM wallet_topup_requests r
                      LEFT JOIN users u ON r.user_id = u.id
                      ORDER BY r.created_at DESC`, [], (err, topupRequests) => {
          if (err) {
            console.error(err);
            topupRequests = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          const success = req.query.success || null;
          const error = req.query.error || null;
          res.render('admin-dashboard', {
            title, view: 'topups', topupRequests, orders: [], products: [], tickets: [], discounts: [], adminUsers: [], users: [],
            stats, search: '', statusFilter: '', paymentFilter: '', lang, success, error, adminId: req.session.adminId, currentPage: page
          });
        });
      });
    } else if (view === 'topup-methods') {
      hasPermission(req, 'can_manage_orders', (hasPerm) => {
        if (!hasPerm) {
          return res.status(403).send('Access denied');
        }
        db.all("SELECT * FROM topup_payment_methods ORDER BY display_order ASC, id ASC", [], (err, topupMethods) => {
          if (err) {
            console.error(err);
            topupMethods = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          const success = req.query.success || null;
          const error = req.query.error || null;
          res.render('admin-dashboard', {
            title, view: 'topup-methods', topupMethods: topupMethods || [], orders: [], products: [], tickets: [], discounts: [], adminUsers: [], users: [],
            stats, search: '', statusFilter: '', paymentFilter: '', lang, success, error, adminId: req.session.adminId
          });
        });
      });
    } else if (view === 'users') {
      if (req.session.adminRole !== 'superadmin') {
        return res.status(403).send('Access denied');
      }
      const search = req.query.q || '';
      let query = "SELECT id, name as full_name, email, phone, created_at, is_verified, is_banned, is_deleted, COALESCE(store_credit, 0) as wallet_balance, CASE WHEN is_banned = 1 THEN 0 ELSE 1 END as is_active FROM users WHERE provider = 'local' AND (is_deleted IS NULL OR is_deleted = 0)";
      let params = [];

      if (search) {
        query += " AND (LOWER(email) LIKE LOWER(?) OR name LIKE ?)";
        const searchPattern = `%${search}%`;
        params.push(searchPattern, searchPattern);
      }

      query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
      params.push(limit, offset);

      db.all(query, params, (err, users) => {
        if (err) {
          console.error(err);
          users = [];
        }
        const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
        res.render('admin-dashboard', {
          title, view: 'users', users, orders: [], products: [], tickets: [], discounts: [], adminUsers: [],
          stats, search, statusFilter: '', paymentFilter: '', lang, adminId: req.session.adminId, currentPage: page
        });
      });
    } else if (view === 'chatbot') {
      hasPermission(req, 'can_manage_site', (hasPerm) => {
        if (!hasPerm) return res.status(403).send('Access denied');
        db.get("SELECT * FROM chatbot_settings LIMIT 1", [], (err, settings) => {
          db.all("SELECT * FROM chatbot_quick_replies ORDER BY display_order ASC", [], (err, replies) => {
            db.all("SELECT * FROM chatbot_faqs ORDER BY id DESC", [], (err, chatFaqs) => {
              const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
              const success = req.query.success || null;
              const error = req.query.error || null;
              res.render('admin-dashboard', {
                title, view: 'chatbot', settings: settings || {}, replies: replies || [], chatFaqs: chatFaqs || [],
                orders: [], products: [], tickets: [], discounts: [], adminUsers: [], users: [],
                stats, search: '', statusFilter: '', paymentFilter: '', lang, success, error, adminId: req.session.adminId
              });
            });
          });
        });
      });
    } else if (view === 'newsletter') {
      hasPermission(req, 'can_manage_site', (hasPerm) => {
        if (!hasPerm) return res.status(403).send('Access denied');
        db.all("SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC", [], (err, subscribers) => {
          db.all("SELECT * FROM newsletter_campaigns ORDER BY created_at DESC", [], (err, campaigns) => {
            const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
            const success = req.query.success || null;
            const error = req.query.error || null;
            res.render('admin-dashboard', {
              title, view: 'newsletter', subscribers: subscribers || [], campaigns: campaigns || [],
              orders: [], products: [], tickets: [], discounts: [], adminUsers: [], users: [],
              stats, search: '', statusFilter: '', paymentFilter: '', lang, success, error, adminId: req.session.adminId
            });
          });
        });
      });
    } else {
      // Orders view (default)
      hasPermission(req, 'can_manage_orders', (hasPerm) => {
        if (!hasPerm) {
          // If admin doesn't have orders permission, redirect to first available view based on their permissions
          console.log('[ADMIN] Admin role', adminRole, 'does not have can_manage_orders permission. Checking other permissions...');

          // Check permissions in priority order and redirect to first available
          hasPermission(req, 'can_manage_tickets', (hasTickets) => {
            if (hasTickets) {
              console.log('[ADMIN] Redirecting to tickets view');
              return res.redirect('/admin?view=tickets');
            }

            hasPermission(req, 'can_manage_products', (hasProducts) => {
              if (hasProducts) {
                console.log('[ADMIN] Redirecting to products view');
                return res.redirect('/admin?view=products');
              }

              hasPermission(req, 'can_manage_discounts', (hasDiscounts) => {
                if (hasDiscounts) {
                  console.log('[ADMIN] Redirecting to discounts view');
                  return res.redirect('/admin?view=discounts');
                }

                // No permissions - show helpful error
                console.error('[ADMIN] Admin role', adminRole, 'has no permissions assigned');
                const errorMsg = lang === 'ar'
                  ? 'لا توجد صلاحيات مخصصة لدورك. يرجى الاتصال بالمدير العام.'
                  : 'No permissions assigned to your role. Please contact a superadmin.';
                return res.status(403).send(errorMsg);
              });
            });
          });
          return;
        }
        let query = `SELECT o.*, COALESCE(o.order_number, 'MG-' || o.id) as order_number, u.name as user_name, u.email as user_email, p.name as product_name, p.name_ar, p.name_en, p.platform, p.type
                         FROM orders o 
                         JOIN users u ON o.user_id = u.id 
                         JOIN products p ON o.product_id = p.id 
                         WHERE 1=1`;
        let params = [];

        if (search) {
          query += " AND (LOWER(u.email) LIKE LOWER(?) OR u.name LIKE ?)";
          const searchPattern = `%${search}%`;
          params.push(searchPattern, searchPattern);
        }

        if (statusFilter && ['New', '2FA Done', 'Under Processing', 'Delivered', 'Closed'].includes(statusFilter)) {
          query += " AND o.status = ?";
          params.push(statusFilter);
        }

        if (paymentFilter && ['Unpaid', 'Proof Submitted', 'Paid', 'Rejected'].includes(paymentFilter)) {
          query += " AND o.payment_status = ?";
          params.push(paymentFilter);
        }

        query += " ORDER BY o.created_at DESC LIMIT ? OFFSET ?";
        params.push(limit, offset);

        db.all(query, params, (err, orders) => {
          if (err) {
            console.error(err);
            orders = [];
          }
          const title = lang === 'ar' ? 'لوحة التحكم | Gaming Zone' : 'Admin Dashboard | Gaming Zone';
          res.render('admin-dashboard', {
            title, view: 'orders', orders, products: [], tickets: [], discounts: [],
            stats, search, statusFilter, paymentFilter, currentPage: page
          });
        });
      });
    }
  }).catch(err => {
    console.error("Dashboard stats error:", err);
    res.status(500).send("Internal Server Error");
  });
});

app.post('/admin/orders/:id/status', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const orderId = req.params.id;
  const { status, status_message } = req.body;
  const lang = req.session.lang || 'ar';

  const allowedStatuses = ['New', '2FA Done', 'Under Processing', 'Delivered', 'Closed'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  // Get old status before update
  db.get("SELECT status FROM orders WHERE id = ?", [orderId], (err, oldOrder) => {
    if (err || !oldOrder) {
      return res.status(500).json({ error: 'Order not found' });
    }

    const oldStatus = oldOrder.status;

    // Update order status and message
    db.run("UPDATE orders SET status = ?, status_message = ? WHERE id = ?",
      [status, status_message || null, orderId],
      (err) => {
        if (err) {
          console.error('[EMAIL] ❌ Error updating order status:', err);
          return res.status(500).json({ error: 'Failed to update status' });
        }

        // Send email notification to customer (only if status changed)
        if (oldStatus !== status) {
          db.get(`SELECT o.*, u.email as user_email, u.name as user_name, p.name_ar, p.name_en, p.platform, p.type
                  FROM orders o
                  JOIN users u ON o.user_id = u.id
                  JOIN products p ON o.product_id = p.id
                  WHERE o.id = ?`, [orderId], (err, order) => {
            if (!err && order && order.user_email) {
              // Get user's preferred language from session or default to Arabic
              const userLang = 'ar'; // Could be stored in user profile, defaulting to ar for now
              const productName = userLang === 'ar' ? (order.name_ar || order.name_en) : (order.name_en || order.name_ar);
              const orderNumber = order.order_number || `MG-${orderId}`;

              const emailSubject = userLang === 'ar'
                ? `تحديث حالة الطلب #${orderNumber} - Gaming Zone`
                : `Order Status Update #${orderNumber} - Gaming Zone`;

              const emailHtml = buildOrderStatusUpdateEmailHtml(
                orderNumber,
                productName,
                oldStatus,
                status,
                status_message || null,
                userLang
              );

              const emailText = userLang === 'ar'
                ? `تم تحديث حالة طلبك #${orderNumber}\n\nالحالة الجديدة: ${status}${status_message ? '\n\n' + status_message : ''}`
                : `Your order #${orderNumber} status has been updated\n\nNew Status: ${status}${status_message ? '\n\n' + status_message : ''}`;

              sendEmail(order.user_email, emailSubject, emailText, emailHtml).then((sent) => {
                if (sent) {
                  console.log('[EMAIL] ✅ Order status update email sent to customer:', order.user_email);
                } else {
                  console.log('[EMAIL] ⚠️  Order status update email failed, but status was updated successfully');
                }
              });
            }
          });
        }

        res.json({ success: true });
      }
    );
  });
});

app.post('/admin/orders/:id/payment-status', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const orderId = req.params.id;
  const { payment_status } = req.body;

  const allowedStatuses = ['Unpaid', 'Proof Submitted', 'Paid', 'Rejected'];
  if (!allowedStatuses.includes(payment_status)) {
    return res.status(400).json({ error: 'Invalid payment status' });
  }

  db.run("UPDATE orders SET payment_status = ? WHERE id = ?", [payment_status, orderId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update payment status' });
    }
    res.json({ success: true });
  });
});

// Delete order route
app.post('/admin/orders/:id/delete', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const orderId = req.params.id;

  db.run("DELETE FROM orders WHERE id = ?", [orderId], (err) => {
    if (err) {
      console.error('[ADMIN] ❌ Error deleting order:', err);
      return res.status(500).json({ error: 'Failed to delete order' });
    }
    console.log(`[ADMIN] ✅ Order ${orderId} deleted successfully`);
    res.json({ success: true });
  });
});

app.post('/admin/orders/:id/send-account-details', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const orderId = req.params.id;
  const { email, password, notes, security_notice_enabled, security_notice_custom } = req.body;
  const lang = req.session.lang || 'ar';

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  // Get order details
  db.get(`SELECT o.*, u.email as user_email, u.name as user_name, p.name_ar, p.name_en
          FROM orders o
          JOIN users u ON o.user_id = u.id
          JOIN products p ON o.product_id = p.id
          WHERE o.id = ?`, [orderId], (err, order) => {
    if (err || !order) {
      console.error('[ADMIN] ❌ Error fetching order:', err);
      return res.status(500).json({ error: 'Order not found' });
    }

    const userLang = 'ar'; // Could be stored in user profile
    const productName = userLang === 'ar' ? (order.name_ar || order.name_en) : (order.name_en || order.name_ar);
    const orderNumber = order.order_number || `MG-${orderId}`;

    // Save per-order security notice settings
    const noticeEnabled = security_notice_enabled === 1 || security_notice_enabled === '1' || security_notice_enabled === true ? 1 : 0;
    const noticeCustom = security_notice_custom && security_notice_custom.trim() !== '' ? security_notice_custom.trim() : null;

    db.run(`UPDATE orders SET security_notice_enabled = ?, security_notice_custom = ? WHERE id = ?`,
      [noticeEnabled, noticeCustom, orderId],
      (err) => {
        if (err) {
          console.error('[ADMIN] ❌ Error updating security notice settings:', err);
          // Continue anyway - don't block email sending
        }
      }
    );

    const emailSubject = userLang === 'ar'
      ? `تفاصيل الحساب #${orderNumber} - Gaming Zone`
      : `Account Details #${orderNumber} - Gaming Zone`;

    // Build email with per-order security notice
    const emailHtml = buildAccountDetailsEmailHtml(
      orderNumber,
      productName,
      email,
      password,
      notes || '',
      noticeEnabled === 1,
      noticeCustom,
      userLang
    );

    const emailText = userLang === 'ar'
      ? `تفاصيل الحساب لطلبك #${orderNumber}\n\nالبريد الإلكتروني: ${email}\nكلمة المرور: ${password}${notes ? '\n\nملاحظات:\n' + notes : ''}`
      : `Account details for your order #${orderNumber}\n\nEmail: ${email}\nPassword: ${password}${notes ? '\n\nNotes:\n' + notes : ''}`;

    sendEmail(order.user_email, emailSubject, emailText, emailHtml).then((sent) => {
      if (sent) {
        console.log('[EMAIL] ✅ Account details email sent to customer:', order.user_email);
        res.json({ success: true, emailSent: true });
      } else {
        console.log('[EMAIL] ⚠️  Account details email failed, but details were prepared');
        res.json({ success: true, emailSent: false });
      }
    }).catch((err) => {
      console.error('[EMAIL] ❌ Error sending account details email:', err);
      res.json({ success: true, emailSent: false });
    });
  });
});

// Deliver order route (updates status to Delivered and sends email)
app.post('/admin/orders/:id/deliver', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const orderId = req.params.id;
  const lang = req.session.lang || 'ar';

  // Get order details
  db.get(`SELECT o.*, u.email as user_email, u.name as user_name, p.name_ar, p.name_en, p.platform, p.type, p.price_jd
          FROM orders o
          JOIN users u ON o.user_id = u.id
          JOIN products p ON o.product_id = p.id
          WHERE o.id = ?`, [orderId], (err, order) => {
    if (err || !order) {
      console.error('[ADMIN] ❌ Error fetching order:', err);
      return res.status(500).json({ error: 'Order not found' });
    }

    // Update order status to Delivered
    db.run("UPDATE orders SET status = ? WHERE id = ?", ['Delivered', orderId], (err) => {
      if (err) {
        console.error('[ADMIN] ❌ Error updating order status:', err);
        return res.status(500).json({ error: 'Failed to update order status' });
      }

      // Send delivery email to customer
      let emailSent = false;
      if (order.user_email) {
        const userLang = 'ar'; // Default to Arabic
        const productName = userLang === 'ar' ? (order.name_ar || order.name_en) : (order.name_en || order.name_ar);
        const orderNumber = order.order_number || `MG-${orderId}`;

        const emailSubject = userLang === 'ar'
          ? `تم تسليم طلبك #${orderNumber} - Gaming Zone`
          : `Your Order #${orderNumber} Has Been Delivered - Gaming Zone`;

        const emailHtml = buildOrderStatusUpdateEmailHtml(
          orderNumber,
          productName,
          order.status || 'New',
          'Delivered',
          null,
          userLang
        );

        const emailText = userLang === 'ar'
          ? `تم تسليم طلبك #${orderNumber}\n\nالمنتج: ${productName}\n\nيرجى التحقق من بريدك الإلكتروني للحصول على تفاصيل الحساب.`
          : `Your order #${orderNumber} has been delivered\n\nProduct: ${productName}\n\nPlease check your email for account details.`;

        sendEmail(order.user_email, emailSubject, emailText, emailHtml).then((sent) => {
          emailSent = sent;
          if (sent) {
            console.log('[EMAIL] ✅ Delivery email sent to customer:', order.user_email);
          } else {
            console.log('[EMAIL] ⚠️  Delivery email failed, but order was marked as Delivered');
          }
        }).catch((emailErr) => {
          console.error('[EMAIL] ❌ Error sending delivery email:', emailErr);
        });
      }

      // Return success (even if email failed, order is still delivered)
      res.json({ success: true, emailSent: emailSent });
    });
  });
});

app.post('/admin/products/add', requireAdmin, requirePermission('can_manage_products'), upload.single('image'), (req, res) => {
  const { name_ar, name_en, platform, type, price_jd, old_price_jd, price_highlight_green, active, description_ar, description_en, is_hot_deal, is_best_seller, hot_deal, best_seller, track_stock, stock, on_sale, sale_price_jd, display_order, has_variations, category_group, duration_edition, instant_delivery } = req.body;
  const hasVariations = has_variations === 'on';

  if (!name_ar || !name_en || !platform || !type || (!hasVariations && !price_jd)) {
    return res.redirect('/admin?view=products&error=missing_fields');
  }

  const activeValue = active === 'on' ? 1 : 0;
  const hotDealValue = (is_hot_deal === 'on' || hot_deal === 'on') ? 1 : 0;
  const bestSellerValue = (is_best_seller === 'on' || best_seller === 'on') ? 1 : 0;
  const trackStockValue = (track_stock === 'on' || track_stock === 'true') ? 1 : 0;
  const stockValue = trackStockValue === 1 && stock ? parseInt(stock) : null;
  const onSaleValue = (on_sale === 'on' || on_sale === 'true') ? 1 : 0;
  const salePriceValue = onSaleValue && sale_price_jd ? parseFloat(sale_price_jd) : null;
  const oldPriceValue = old_price_jd ? parseFloat(old_price_jd) : null;
  const priceHighlightGreen = (price_highlight_green === 'on' || price_highlight_green === 'true') ? 1 : 0;
  const displayOrderValue = display_order ? parseInt(display_order) : 9999;
  const imageUrl = req.file ? '/uploads/' + req.file.filename : null;
  const name = name_ar || name_en; // Fallback for backward compatibility

  // Explicitly set parent_id to NULL and is_variation to 0 for new Main Products
  db.run(`INSERT INTO products (name, name_ar, name_en, platform, type, price_jd, old_price_jd, price_highlight_green, active, description_ar, description_en, image_url, hot_deal, best_seller, is_hot_deal, is_best_seller, track_stock, stock, on_sale, sale_price_jd, display_order, parent_id, is_variation, category_group, duration_edition, instant_delivery) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 0, ?, ?, ?)`,
    [name, name_ar, name_en, platform, type, hasVariations ? 0 : parseFloat(price_jd), oldPriceValue, priceHighlightGreen, activeValue, description_ar || null, description_en || null, imageUrl, hotDealValue, bestSellerValue, hotDealValue, bestSellerValue, trackStockValue, stockValue, onSaleValue, salePriceValue, displayOrderValue, category_group || 'Games', duration_edition || null, instant_delivery || 'no'],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=products&error=add_failed');
      }
      res.redirect('/admin?view=products');
    }
  );
});

// Route to add a variation to a product
// Route to add a variation to a product
app.post('/admin/products/:id/add-variant', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const parentId = req.params.id;
  const { platform, type_ar, type_en, price_jd, stock, active } = req.body;

  if (!platform || !type_ar || !type_en || !price_jd) {
    return res.redirect(`/admin?view=products&action=edit&id=${parentId}&error=missing_fields`);
  }

  db.get("SELECT * FROM products WHERE id = ?", [parentId], (err, parent) => {
    if (err || !parent) {
      return res.redirect('/admin?view=products&error=parent_not_found');
    }

    const newNameAr = `${parent.name_ar} (${platform} - ${type_ar})`;
    const newNameEn = `${parent.name_en} (${platform} - ${type_en})`;
    const newName = `${parent.name_en} (${platform} - ${type_en})`;

    const activeValue = (active === '1' || active === 1 || active === 'on') ? 1 : 0;

    db.run(`INSERT INTO products (
            name, name_ar, name_en, 
            description_ar, description_en, 
            image_url, 
            platform, type, 
            price_jd, stock, track_stock, 
            active, 
            parent_id, is_variation, 
            display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, 1, ?)`,
      [
        newName, newNameAr, newNameEn,
        parent.description_ar, parent.description_en,
        parent.image_url,
        platform, type_en,
        parseFloat(price_jd), parseInt(stock) || 0,
        activeValue,
        parentId,
        parent.display_order
      ],
      (err) => {
        if (err) {
          console.error(err);
          return res.redirect(`/admin?view=products&action=edit&id=${parentId}&error=add_variant_failed`);
        }
        res.redirect(`/admin?view=products&action=edit&id=${parentId}&success=variant_added`);
      });
  });
});

// Bulk add variations
app.post('/admin/products/:id/add-variants-bulk', requireAdmin, requirePermission('can_manage_products'), express.json(), (req, res) => {
  const parentId = req.params.id;
  const variants = req.body.variants; // Expecting an array

  if (!variants || !Array.isArray(variants)) {
    return res.json({ success: false, error: 'invalid_data' });
  }

  db.get("SELECT * FROM products WHERE id = ?", [parentId], (err, parent) => {
    if (err || !parent) return res.json({ success: false, error: 'parent_not_found' });

    const stmt = db.prepare(`INSERT INTO products (
            name, name_ar, name_en, 
            description_ar, description_en, 
            image_url, 
            platform, type, 
            price_jd, stock, track_stock, 
            active, 
            parent_id, is_variation, 
            display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, 1, ?)`);

    let completed = 0;
    let errors = 0;

    variants.forEach(v => {
      const vNameAr = `${parent.name_ar} (${v.platform} - ${v.type_ar})`;
      const vNameEn = `${parent.name_en} (${v.platform} - ${v.type_en})`;
      const vName = `${parent.name_en} (${v.platform} - ${v.type_en})`;

      stmt.run([
        vName, vNameAr, vNameEn,
        parent.description_ar, parent.description_en,
        parent.image_url,
        v.platform, v.type_en,
        parseFloat(v.price_jd), parseInt(v.stock) || 0,
        1,
        parentId,
        parent.display_order
      ], (err) => {
        completed++;
        if (err) errors++;
        if (completed === variants.length) {
          stmt.finalize();
          res.json({ success: errors === 0, errors });
        }
      });
    });
  });
});

// Delete variation route
app.post('/admin/products/variations/:id/delete', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const variationId = req.params.id;

  db.get("SELECT parent_id FROM products WHERE id = ?", [variationId], (err, row) => {
    if (err || !row) return res.json({ success: false });

    const parentId = row.parent_id;
    db.run("DELETE FROM products WHERE id = ?", [variationId], (err) => {
      if (err) return res.json({ success: false });
      // Redirect happens on frontend usually for delete, or return json
      // But if called via form:
      res.redirect(`/admin?view=products&action=edit&id=${parentId}&success=variant_deleted`);
    });
  });
});


app.post('/admin/products/:id/edit', requireAdmin, requirePermission('can_manage_products'), upload.single('image'), (req, res) => {
  const productId = req.params.id;
  const { name_ar, name_en, platform, type, price_jd, old_price_jd, price_highlight_green, active, description_ar, description_en, is_hot_deal, is_best_seller, hot_deal, best_seller, track_stock, stock, on_sale, sale_price_jd, display_order, category_group, duration_edition, instant_delivery } = req.body;

  if (!name_ar || !name_en || !platform || !type || !price_jd) {
    return res.redirect('/admin?view=products&error=missing_fields');
  }

  const activeValue = active === 'on' ? 1 : 0;
  const hotDealValue = (is_hot_deal === 'on' || hot_deal === 'on' || is_hot_deal === 'true') ? 1 : 0;
  const bestSellerValue = (is_best_seller === 'on' || best_seller === 'on' || is_best_seller === 'true') ? 1 : 0;
  const trackStockValue = (track_stock === 'on' || track_stock === 'true') ? 1 : 0;
  const stockValue = trackStockValue === 1 && stock ? parseInt(stock) : null;
  const onSaleValue = (on_sale === 'on' || on_sale === 'true') ? 1 : 0;
  const salePriceValue = onSaleValue && sale_price_jd ? parseFloat(sale_price_jd) : null;
  const oldPriceValue = old_price_jd ? parseFloat(old_price_jd) : null;
  const priceHighlightGreen = (price_highlight_green === 'on' || price_highlight_green === 'true') ? 1 : 0;
  const name = name_ar || name_en;

  const displayOrderValue = display_order ? parseInt(display_order) : 9999;

  if (req.file) {
    const imageUrl = '/uploads/' + req.file.filename;
    db.run(`UPDATE products SET name = ?, name_ar = ?, name_en = ?, platform = ?, type = ?, price_jd = ?, old_price_jd = ?, price_highlight_green = ?, active = ?, 
            description_ar = ?, description_en = ?, image_url = ?, hot_deal = ?, best_seller = ?, is_hot_deal = ?, is_best_seller = ?, track_stock = ?, stock = ?, on_sale = ?, sale_price_jd = ?, display_order = ?,
            category_group = ?, duration_edition = ?, instant_delivery = ? WHERE id = ?`,
      [name, name_ar, name_en, platform, type, parseFloat(price_jd), oldPriceValue, priceHighlightGreen, activeValue, description_ar || null, description_en || null, imageUrl, hotDealValue, bestSellerValue, hotDealValue, bestSellerValue, trackStockValue, stockValue, onSaleValue, salePriceValue, displayOrderValue, category_group || 'Games', duration_edition || null, instant_delivery || 'no', productId],
      (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/admin?view=products&error=edit_failed');
        }
        res.redirect('/admin?view=products');
      }
    );
  } else {
    db.run(`UPDATE products SET name = ?, name_ar = ?, name_en = ?, platform = ?, type = ?, price_jd = ?, old_price_jd = ?, price_highlight_green = ?, active = ?, 
            description_ar = ?, description_en = ?, hot_deal = ?, best_seller = ?, is_hot_deal = ?, is_best_seller = ?, track_stock = ?, stock = ?, on_sale = ?, sale_price_jd = ?, display_order = ?,
            category_group = ?, duration_edition = ?, instant_delivery = ? WHERE id = ?`,
      [name, name_ar, name_en, platform, type, parseFloat(price_jd), oldPriceValue, priceHighlightGreen, activeValue, description_ar || null, description_en || null, hotDealValue, bestSellerValue, hotDealValue, bestSellerValue, trackStockValue, stockValue, onSaleValue, salePriceValue, displayOrderValue, category_group || 'Games', duration_edition || null, instant_delivery || 'no', productId],
      (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/admin?view=products&error=edit_failed');
        }
        res.redirect('/admin?view=products');
      }
    );
  }
});

// Advanced Tab quick-update (AJAX)
app.post('/admin/products/:id/update-advanced', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const productId = req.params.id;
  const { hot_deal, instant_delivery, track_stock, stock, on_sale, sale_price_jd } = req.body;

  const hotDealValue = hot_deal ? 1 : 0;
  const instantDeliveryValue = instant_delivery ? 'yes' : 'no';
  const trackStockValue = track_stock ? 1 : 0;
  const stockValue = trackStockValue && stock ? parseInt(stock) : null;
  const onSaleValue = on_sale ? 1 : 0;
  const salePriceValue = onSaleValue && sale_price_jd ? parseFloat(sale_price_jd) : null;

  db.run(`UPDATE products SET hot_deal = ?, is_hot_deal = ?, instant_delivery = ?, track_stock = ?, stock = ?, on_sale = ?, sale_price_jd = ? WHERE id = ?`,
    [hotDealValue, hotDealValue, instantDeliveryValue, trackStockValue, stockValue, onSaleValue, salePriceValue, productId],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to update advanced settings' });
      }
      res.json({ success: true });
    }
  );
});

app.post('/admin/products/:id/delete', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const productId = req.params.id;

  db.run("DELETE FROM products WHERE id = ?", [productId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete product' });
    }
    res.json({ success: true });
  });
});

app.post('/admin/discounts/add', requireAdmin, requirePermission('can_manage_discounts'), (req, res) => {
  const { code, type, value, max_uses_total, max_uses_per_user, active, starts_at, ends_at } = req.body;

  if (!code || !type || !value) {
    return res.redirect('/admin?view=discounts&error=missing_fields');
  }

  const activeValue = active === 'on' ? 1 : 0;
  const maxTotal = max_uses_total ? parseInt(max_uses_total) : 0;
  const maxPerUser = max_uses_per_user ? parseInt(max_uses_per_user) : 1;

  db.run(`INSERT INTO discounts (code, type, value, max_uses_total, max_uses_per_user, active, starts_at, ends_at) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [code, type, parseFloat(value), maxTotal, maxPerUser, activeValue, starts_at || null, ends_at || null],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=discounts&error=add_failed');
      }
      res.redirect('/admin?view=discounts');
    }
  );
});

app.post('/admin/discounts/:id/edit', requireAdmin, requirePermission('can_manage_discounts'), (req, res) => {
  const discountId = req.params.id;
  const { code, type, value, max_uses_total, max_uses_per_user, active, starts_at, ends_at } = req.body;

  if (!code || !type || !value) {
    return res.redirect('/admin?view=discounts&error=missing_fields');
  }

  const activeValue = active === 'on' ? 1 : 0;
  const maxTotal = max_uses_total ? parseInt(max_uses_total) : 0;
  const maxPerUser = max_uses_per_user ? parseInt(max_uses_per_user) : 1;

  db.run(`UPDATE discounts SET code = ?, type = ?, value = ?, max_uses_total = ?, max_uses_per_user = ?, 
          active = ?, starts_at = ?, ends_at = ? WHERE id = ?`,
    [code, type, parseFloat(value), maxTotal, maxPerUser, activeValue, starts_at || null, ends_at || null, discountId],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=discounts&error=edit_failed');
      }
      res.redirect('/admin?view=discounts');
    }
  );
});

app.post('/admin/discounts/:id/delete', requireAdmin, requirePermission('can_manage_discounts'), (req, res) => {
  const discountId = req.params.id;

  db.run("DELETE FROM discounts WHERE id = ?", [discountId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete discount' });
    }
    res.json({ success: true });
  });
});

// Promo Codes Admin Routes
app.post('/admin/promo-codes/create', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const { code, type, amountJD, productId, maxUses, expiresAt, isActive } = req.body;
  const lang = req.session.lang || 'ar';

  if (!code || !code.trim()) {
    return res.json({ success: false, message: lang === 'ar' ? 'الكود مطلوب' : 'Code is required' });
  }

  if (!type || (type !== 'WALLET_CREDIT' && type !== 'FREE_PRODUCT')) {
    return res.json({ success: false, message: lang === 'ar' ? 'النوع غير صحيح' : 'Invalid type' });
  }

  if (type === 'WALLET_CREDIT' && (!amountJD || parseFloat(amountJD) <= 0)) {
    return res.json({ success: false, message: lang === 'ar' ? 'المبلغ مطلوب ويجب أن يكون أكبر من صفر' : 'Amount is required and must be greater than zero' });
  }

  if (type === 'FREE_PRODUCT' && (!productId || !parseInt(productId))) {
    return res.json({ success: false, message: lang === 'ar' ? 'المنتج مطلوب' : 'Product is required' });
  }

  // Check if code already exists
  db.get("SELECT id FROM promo_codes WHERE code = ?", [code.trim().toUpperCase()], (err, existing) => {
    if (err) {
      console.error('Error checking promo code:', err);
      return res.json({ success: false, message: lang === 'ar' ? 'حدث خطأ' : 'An error occurred' });
    }

    if (existing) {
      return res.json({ success: false, message: lang === 'ar' ? 'الكود موجود بالفعل' : 'Code already exists' });
    }

    // Insert promo code
    const promoCode = code.trim().toUpperCase();
    const amount = type === 'WALLET_CREDIT' ? parseFloat(amountJD) : null;
    const product = type === 'FREE_PRODUCT' ? parseInt(productId) : null;
    const maxUsesValue = maxUses ? parseInt(maxUses) : 0;
    const expires = expiresAt && expiresAt.trim() ? expiresAt : null;
    const active = isActive === true || isActive === 'true' || isActive === 1 ? 1 : 0;

    db.run(`INSERT INTO promo_codes (code, type, amountJD, productId, maxUses, expiresAt, isActive, usesCount, createdAt) 
            VALUES (?, ?, ?, ?, ?, ?, ?, 0, datetime('now'))`,
      [promoCode, type, amount, product, maxUsesValue, expires, active],
      function (err) {
        if (err) {
          console.error('Error creating promo code:', err);
          return res.json({ success: false, message: lang === 'ar' ? 'فشل إنشاء كود الخصم' : 'Failed to create promo code' });
        }

        res.json({ success: true, message: lang === 'ar' ? 'تم إنشاء كود الخصم بنجاح' : 'Promo code created successfully' });
      }
    );
  });
});

app.post('/admin/promo-codes/toggle/:id', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const promoId = req.params.id;
  const lang = req.session.lang || 'ar';

  db.get("SELECT isActive FROM promo_codes WHERE id = ?", [promoId], (err, promo) => {
    if (err || !promo) {
      return res.json({ success: false, message: lang === 'ar' ? 'كود الخصم غير موجود' : 'Promo code not found' });
    }

    const newStatus = promo.isActive === 1 ? 0 : 1;
    db.run("UPDATE promo_codes SET isActive = ? WHERE id = ?", [newStatus, promoId], (err) => {
      if (err) {
        console.error('Error toggling promo code:', err);
        return res.json({ success: false, message: lang === 'ar' ? 'فشل تحديث كود الخصم' : 'Failed to update promo code' });
      }

      res.json({ success: true });
    });
  });
});

app.post('/admin/promo-codes/delete/:id', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const promoId = req.params.id;
  const lang = req.session.lang || 'ar';

  // Delete redemptions first
  db.run("DELETE FROM promo_redemptions WHERE promoId = ?", [promoId], (err) => {
    if (err) {
      console.error('Error deleting promo redemptions:', err);
    }

    // Delete promo code
    db.run("DELETE FROM promo_codes WHERE id = ?", [promoId], (err) => {
      if (err) {
        console.error('Error deleting promo code:', err);
        return res.json({ success: false, message: lang === 'ar' ? 'فشل حذف كود الخصم' : 'Failed to delete promo code' });
      }

      res.json({ success: true });
    });
  });
});

app.post('/admin/site-settings/update', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const updates = req.body;
  const lang = req.session.lang || 'ar';

  if (!updates || Object.keys(updates).length === 0) {
    return res.redirect('/admin?view=site-settings&error=no_data');
  }

  let processed = 0;
  const keys = Object.keys(updates);

  const updateNext = () => {
    if (processed >= keys.length) {
      return res.redirect('/admin?view=site-settings&success=settings_updated');
    }

    const key = keys[processed];
    const value = updates[key];

    db.run("INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now'))", [key, value], (err) => {
      if (err) {
        console.error(`[ADMIN] ❌ Error updating site setting ${key}:`, err);
      }
      processed++;
      updateNext();
    });
  };

  updateNext();
});

app.post('/admin/tickets/:id/reply', requireAdmin, requirePermission('can_manage_tickets'), (req, res) => {
  const ticketId = req.params.id;
  const { message } = req.body;
  const adminId = req.session.adminId;
  const lang = req.session.lang || 'ar';

  if (!message || !message.trim()) {
    const errorMsg = lang === 'ar' ? 'الرسالة مطلوبة' : 'Message is required';
    return res.redirect(`/admin?view=tickets&ticket=${ticketId}&error=${encodeURIComponent(errorMsg)}`);
  }

  // Add admin message to thread
  db.run("INSERT INTO ticket_messages (ticket_id, sender_type, sender_id, message) VALUES (?, ?, ?, ?)",
    [ticketId, 'admin', adminId, message.trim()],
    (err) => {
      if (err) {
        console.error(err);
        const errorMsg = lang === 'ar' ? 'فشل إرسال الرد' : 'Failed to send reply';
        return res.redirect(`/admin?view=tickets&ticket=${ticketId}&error=${encodeURIComponent(errorMsg)}`);
      }

      // Update ticket status to In Progress if it was Open
      db.get("SELECT status FROM tickets WHERE id = ?", [ticketId], (err, ticket) => {
        if (!err && ticket && ticket.status === 'Open') {
          db.run("UPDATE tickets SET status = 'In Progress' WHERE id = ?", [ticketId]);
        }
      });

      // Send email notification to user about admin reply
      db.get("SELECT t.*, u.email as user_email, u.name as user_name FROM tickets t LEFT JOIN users u ON t.user_id = u.id WHERE t.id = ?", [ticketId], (err, ticket) => {
        if (!err && ticket && ticket.user_email) {
          const emailSubject = lang === 'ar' ? 'رد على تذكرتك - Gaming Zone' : 'Reply to Your Ticket - Gaming Zone';
          const emailHtml = buildTicketReplyEmailHtml(ticket.subject, message.trim(), lang);
          const emailText = lang === 'ar'
            ? `تم الرد على تذكرتك "${ticket.subject}"\n\nالرد:\n${message.trim()}`
            : `Reply to your ticket "${ticket.subject}"\n\nReply:\n${message.trim()}`;
          sendEmail(ticket.user_email, emailSubject, emailText, emailHtml);
        }
      });

      const successMsg = lang === 'ar' ? 'تم إرسال الرد بنجاح' : 'Reply sent successfully';
      res.redirect(`/admin?view=tickets&ticket=${ticketId}&success=${encodeURIComponent(successMsg)}`);
    }
  );
});

// Admin Ticket Status Update (API)
app.post('/admin/tickets/:id/status', requireAdmin, requirePermission('can_manage_tickets'), (req, res) => {
  const ticketId = req.params.id;
  const { status } = req.body;

  const allowedStatuses = ['Open', 'In Progress', 'Closed'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  db.run("UPDATE tickets SET status = ? WHERE id = ?", [status, ticketId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update status' });
    }
    res.json({ success: true });
  });
});

// Admin Resolve & Close Ticket
app.post('/admin/tickets/:id/resolve', requireAdmin, requirePermission('can_manage_tickets'), (req, res) => {
  const ticketId = req.params.id;
  const lang = req.session.lang || 'ar';

  db.run("UPDATE tickets SET status = 'Closed' WHERE id = ?", [ticketId], (err) => {
    if (err) {
      console.error(err);
      return res.redirect(`/admin?view=tickets&error=Failed to resolve ticket`);
    }
    const successMsg = lang === 'ar' ? 'تم إغلاق التذكرة بنجاح' : 'Ticket resolved and closed';
    res.redirect(`/admin?view=tickets&success=${encodeURIComponent(successMsg)}`);
  });
});

// Admin Delete Ticket
app.post('/admin/tickets/:id/delete', requireAdmin, requirePermission('can_manage_tickets'), (req, res) => {
  const ticketId = req.params.id;
  const lang = req.session.lang || 'ar';

  db.run("DELETE FROM ticket_messages WHERE ticket_id = ?", [ticketId], (err) => {
    if (err) console.error(err);
    db.run("DELETE FROM tickets WHERE id = ?", [ticketId], (err) => {
      if (err) {
        console.error(err);
        return res.redirect(`/admin?view=tickets&error=Failed to delete ticket`);
      }
      const successMsg = lang === 'ar' ? 'تم حذف التذكرة نهائياً' : 'Ticket deleted permanently';
      res.redirect(`/admin?view=tickets&success=${encodeURIComponent(successMsg)}`);
    });
  });
});

app.post('/admin/about/save', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
  const { title_ar, title_en, content_ar, content_en } = req.body;

  db.run(`UPDATE pages SET title_ar = ?, title_en = ?, content_ar = ?, content_en = ? WHERE slug = 'about'`,
    [title_ar || '', title_en || '', content_ar || '', content_en || ''],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=pages&error=save_failed');
      }
      res.redirect('/admin?view=pages');
    }
  );
});

app.post('/admin/admin-users/add', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const { username, email, password, role } = req.body;
  const lang = req.session.lang || 'ar';

  if (!username || !email || !password || !role) {
    return res.redirect('/admin?view=admin-users&error=missing_fields');
  }

  // Validate role exists in admin_permissions table
  db.get("SELECT role FROM admin_permissions WHERE role = ?", [role], (err, permRow) => {
    if (err || !permRow) {
      console.error('[ADMIN] Role', role, 'not found in admin_permissions table');
      const errorMsg = lang === 'ar'
        ? 'الدور المحدد غير موجود في قاعدة البيانات. يرجى اختيار دور صحيح.'
        : 'The selected role does not exist in the database. Please select a valid role.';
      return res.redirect(`/admin?view=admin-users&error=${encodeURIComponent(errorMsg)}`);
    }

    bcrypt.hash(password, 10, (err, hash) => {
      if (err) {
        return res.redirect('/admin?view=admin-users&error=hash_failed');
      }

      db.run(`INSERT INTO admin_users (username, email, password_hash, role, is_active) 
            VALUES (?, ?, ?, ?, ?)`,
        [username, email, hash, role, 1],
        (err) => {
          if (err) {
            console.error('[ADMIN] Error creating admin user:', err);
            return res.redirect('/admin?view=admin-users&error=add_failed');
          }
          console.log('[ADMIN] Admin user created successfully:', username, 'role:', role);
          res.redirect('/admin?view=admin-users');
        }
      );
    });
  });
});

app.post('/admin/admin-users/:id/toggle', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const adminId = req.params.id;

  db.get("SELECT is_active FROM admin_users WHERE id = ?", [adminId], (err, admin) => {
    if (err || !admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    const newStatus = admin.is_active ? 0 : 1;
    db.run("UPDATE admin_users SET is_active = ? WHERE id = ?", [newStatus, adminId], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to update status' });
      }
      res.json({ success: true });
    });
  });
});

app.post('/admin/admin-users/:id/change-username', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const adminId = req.params.id;
  const { username } = req.body;
  const lang = req.session.lang || 'ar';

  if (!username || !username.trim()) {
    return res.json({ success: false, message: lang === 'ar' ? 'اسم المستخدم مطلوب' : 'Username is required' });
  }

  const newUsername = username.trim();

  // Check if username already exists
  db.get("SELECT id FROM admin_users WHERE username = ? AND id != ?", [newUsername, adminId], (err, existing) => {
    if (err) {
      console.error('Error checking username:', err);
      return res.json({ success: false, message: lang === 'ar' ? 'حدث خطأ' : 'An error occurred' });
    }

    if (existing) {
      return res.json({ success: false, message: lang === 'ar' ? 'اسم المستخدم موجود بالفعل' : 'Username already exists' });
    }

    // Update username
    db.run("UPDATE admin_users SET username = ? WHERE id = ?", [newUsername, adminId], (err) => {
      if (err) {
        console.error('Error updating username:', err);
        return res.json({ success: false, message: lang === 'ar' ? 'فشل تغيير اسم المستخدم' : 'Failed to change username' });
      }

      res.json({ success: true, message: lang === 'ar' ? 'تم تغيير اسم المستخدم بنجاح' : 'Username changed successfully' });
    });
  });
});

app.post('/admin/admin-users/:id/change-password', requireAdmin, (req, res) => {
  const adminId = req.params.id;
  const { currentPassword, newPassword } = req.body;
  const lang = req.session.lang || 'ar';
  const currentAdminId = req.session.adminId;

  // Superadmin can change any admin's password, or admin can change their own
  if (req.session.adminRole !== 'superadmin' && adminId != currentAdminId) {
    return res.status(403).json({ success: false, message: lang === 'ar' ? 'غير مصرح' : 'Access denied' });
  }

  if (!currentPassword || !newPassword) {
    return res.json({ success: false, message: lang === 'ar' ? 'جميع الحقول مطلوبة' : 'All fields are required' });
  }

  if (newPassword.length < 8) {
    return res.json({ success: false, message: lang === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters' });
  }

  // Verify current password
  db.get("SELECT password_hash FROM admin_users WHERE id = ?", [adminId], (err, admin) => {
    if (err || !admin) {
      return res.json({ success: false, message: lang === 'ar' ? 'المدير غير موجود' : 'Admin not found' });
    }

    bcrypt.compare(currentPassword, admin.password_hash, (err, match) => {
      if (err || !match) {
        return res.json({ success: false, message: lang === 'ar' ? 'كلمة المرور الحالية غير صحيحة' : 'Current password is incorrect' });
      }

      // Hash new password
      bcrypt.hash(newPassword, 10, (err, hash) => {
        if (err) {
          console.error('Error hashing password:', err);
          return res.json({ success: false, message: lang === 'ar' ? 'خطأ في التشفير' : 'Encryption error' });
        }

        // Update password
        db.run("UPDATE admin_users SET password_hash = ? WHERE id = ?", [hash, adminId], (err) => {
          if (err) {
            console.error('Error updating password:', err);
            return res.json({ success: false, message: lang === 'ar' ? 'فشل تغيير كلمة المرور' : 'Failed to change password' });
          }

          res.json({ success: true, message: lang === 'ar' ? 'تم تغيير كلمة المرور بنجاح' : 'Password changed successfully' });
        });
      });
    });
  });
});

app.post('/admin/admin-users/:id/reset-password', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const adminId = req.params.id;
  const tempPassword = Math.random().toString(36).slice(-8);

  bcrypt.hash(tempPassword, 10, (err, hash) => {
    if (err) {
      return res.status(500).json({ error: 'Hash failed' });
    }

    db.run("UPDATE admin_users SET password_hash = ? WHERE id = ?", [hash, adminId], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to reset password' });
      }
      res.json({ success: true, tempPassword });
    });
  });
});

// Admin notification routes
app.post('/admin/notifications/send', requireAdmin, requirePermission('superadmin'), (req, res) => {
  const { target_group, subject, message } = req.body;
  const adminId = req.session.adminId;
  const lang = req.session.lang || 'ar';

  if (!target_group || !subject || !message) {
    return res.redirect('/admin?view=notifications&error=' + encodeURIComponent(lang === 'ar' ? 'جميع الحقول مطلوبة' : 'All fields are required'));
  }

  // Build query based on target group
  let userQuery = "SELECT id, email, name, preferred_lang, email_marketing, email_security, email_orders FROM users WHERE provider = 'local' AND (is_deleted IS NULL OR is_deleted = 0) AND is_verified = 1";
  let userParams = [];

  if (target_group === 'marketing') {
    userQuery += " AND email_marketing = 1";
  } else if (target_group === 'security') {
    userQuery += " AND email_security = 1";
  } else if (target_group === 'orders') {
    userQuery += " AND email_orders = 1";
  }

  db.all(userQuery, userParams, (err, users) => {
    if (err) {
      console.error('[NOTIFICATIONS] Error fetching users:', err);
      return res.redirect('/admin?view=notifications&error=' + encodeURIComponent(lang === 'ar' ? 'خطأ في جلب المستخدمين' : 'Error fetching users'));
    }

    if (!users || users.length === 0) {
      return res.redirect('/admin?view=notifications&error=' + encodeURIComponent(lang === 'ar' ? 'لا يوجد مستخدمون يطابقون المعايير' : 'No users match the criteria'));
    }

    let sentCount = 0;
    let failedCount = 0;
    const totalUsers = users.length;

    // Send email to each user
    users.forEach((user, index) => {
      const userLang = user.preferred_lang || 'ar';
      const emailContent = `
        <tr>
          <td style="padding: 40px 30px;">
            <p style="margin: 0 0 20px 0; color: #b0c4d4; font-size: 15px; line-height: 1.8; text-align: ${userLang === 'ar' ? 'right' : 'left'}; white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
          </td>
        </tr>
      `;

      const emailHtml = buildEmailTemplate(subject, emailContent, userLang);

      setTimeout(() => {
        sendEmail(user.email, subject, message, emailHtml).then(() => {
          sentCount++;
          if (sentCount + failedCount === totalUsers) {
            // Log notification
            db.run(`INSERT INTO notification_logs (admin_id, target_group, subject, message, recipients_count) 
                    VALUES (?, ?, ?, ?, ?)`,
              [adminId, target_group, subject, message, sentCount], (err) => {
                if (err) console.error('[NOTIFICATIONS] Error logging notification:', err);
              });

            res.redirect('/admin?view=notifications&success=' + encodeURIComponent(
              lang === 'ar'
                ? `تم إرسال الإشعار إلى ${sentCount} مستخدم بنجاح`
                : `Notification sent successfully to ${sentCount} users`
            ));
          }
        }).catch((error) => {
          console.error(`[NOTIFICATIONS] Failed to send to ${user.email}:`, error);
          failedCount++;
          if (sentCount + failedCount === totalUsers) {
            db.run(`INSERT INTO notification_logs (admin_id, target_group, subject, message, recipients_count) 
                    VALUES (?, ?, ?, ?, ?)`,
              [adminId, target_group, subject, message, sentCount], (err) => {
                if (err) console.error('[NOTIFICATIONS] Error logging notification:', err);
              });

            res.redirect('/admin?view=notifications&success=' + encodeURIComponent(
              lang === 'ar'
                ? `تم إرسال الإشعار إلى ${sentCount} مستخدم (فشل ${failedCount})`
                : `Notification sent to ${sentCount} users (${failedCount} failed)`
            ));
          }
        });
      }, index * 100); // Stagger emails by 100ms
    });
  });
});

// Email settings routes removed - now handled in delivery system

// User delete own review
app.post('/reviews/:id/delete', requireUser, (req, res) => {
  const reviewId = req.params.id;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  // Verify ownership
  db.get("SELECT user_id FROM reviews WHERE id = ?", [reviewId], (err, review) => {
    if (err || !review) {
      return res.redirect('/account?error=review_not_found');
    }

    if (review.user_id !== userId) {
      return res.redirect('/account?error=unauthorized');
    }

    db.run("DELETE FROM reviews WHERE id = ?", [reviewId], (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/account?error=delete_failed');
      }
      res.redirect('/account?success=review_deleted');
    });
  });
});

app.post('/admin/reviews/:id/delete', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const reviewId = req.params.id;

  db.run("DELETE FROM reviews WHERE id = ?", [reviewId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete review' });
    }
    res.json({ success: true });
  });
});

app.post('/admin/users/:id/reset-password', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const userId = req.params.id;
  const tempPassword = Math.random().toString(36).slice(-8);

  bcrypt.hash(tempPassword, 10, (err, hash) => {
    if (err) {
      return res.status(500).json({ error: 'Hash failed' });
    }

    db.run("UPDATE users SET password_hash = ? WHERE id = ?", [hash, userId], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to reset password' });
      }
      res.json({ success: true, tempPassword });
    });
  });
});

// Ban user
app.post('/admin/users/:id/ban', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const userId = req.params.id;
  db.run("UPDATE users SET is_banned = 1 WHERE id = ?", [userId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to ban user' });
    }
    res.json({ success: true });
  });
});

// Unban user
app.post('/admin/users/:id/unban', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const userId = req.params.id;
  db.run("UPDATE users SET is_banned = 0 WHERE id = ?", [userId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to unban user' });
    }
    res.json({ success: true });
  });
});

// Delete admin account (hard delete - removes admin completely)
app.post('/admin/admins/:id/delete', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const adminId = parseInt(req.params.id);
  const currentAdminId = req.session.adminId;
  const lang = req.session.lang || 'ar';

  // Prevent self-deletion
  if (adminId === currentAdminId) {
    return res.status(400).json({ error: lang === 'ar' ? 'لا يمكنك حذف حسابك الخاص' : 'You cannot delete your own account' });
  }

  // Delete admin and related permissions
  db.serialize(() => {
    // Note: admin_permissions table uses role as primary key, so we need to get role first
    db.get("SELECT role FROM admin_users WHERE id = ?", [adminId], (err, admin) => {
      if (err || !admin) {
        return res.status(404).json({ error: lang === 'ar' ? 'المدير غير موجود' : 'Admin not found' });
      }

      // Delete admin user
      db.run("DELETE FROM admin_users WHERE id = ?", [adminId], (err) => {
        if (err) {
          console.error('Error deleting admin:', err);
          return res.status(500).json({ error: lang === 'ar' ? 'فشل حذف المدير' : 'Failed to delete admin' });
        }

        // Note: We don't delete from admin_permissions as it's role-based, not user-based
        res.json({ success: true, message: lang === 'ar' ? 'تم حذف المدير بنجاح' : 'Admin deleted successfully' });
      });
    });
  });
});

// Delete user (soft deletion - anonymizes data, sets is_deleted flag)
// This is safer than hard delete as it preserves order history while protecting user privacy
app.post('/admin/users/:id/delete', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const userId = req.params.id;
  const lang = req.session.lang || 'ar';

  // Soft delete: anonymize user data and set is_deleted flag
  // This preserves order history while protecting user privacy
  db.serialize(() => {
    // Anonymize user data
    const anonymizedEmail = `deleted_${userId}_${Date.now()}@deleted.local`;
    const anonymizedName = `Deleted User ${userId}`;

    db.run(`UPDATE users 
            SET is_deleted = 1, 
                email = ?, 
                name = ?,
                password_hash = '',
                phone = NULL
            WHERE id = ?`,
      [anonymizedEmail, anonymizedName, userId],
      (err) => {
        if (err) {
          console.error('Error soft deleting user:', err);
          return res.status(500).json({ error: lang === 'ar' ? 'فشل حذف المستخدم' : 'Failed to delete user' });
        }

        // Set user_id to NULL in related tables to preserve data integrity
        db.run("UPDATE orders SET user_id = NULL WHERE user_id = ?", [userId]);
        db.run("UPDATE tickets SET user_id = NULL WHERE user_id = ?", [userId]);
        db.run("DELETE FROM reviews WHERE user_id = ?", [userId]);
        db.run("DELETE FROM discount_uses WHERE user_id = ?", [userId]);
        db.run("DELETE FROM otp_requests WHERE user_id = ?", [userId]);
        db.run("DELETE FROM wallet_transactions WHERE user_id = ?", [userId]);
        db.run("DELETE FROM login_activity WHERE user_id = ?", [userId]);

        res.json({ success: true, message: lang === 'ar' ? 'تم حذف المستخدم بنجاح' : 'User deleted successfully' });
      }
    );
  });
});

// FAQ admin routes
app.post('/admin/faqs/add', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
  const { question_ar, question_en, answer_ar, answer_en, display_order, active } = req.body;
  const lang = req.session.lang || 'ar';

  if (!question_ar || !question_en || !answer_ar || !answer_en) {
    return res.redirect('/admin?view=faqs&error=missing_fields');
  }

  db.get("SELECT MAX(display_order) as max_order FROM faqs", [], (err, row) => {
    const order = display_order || ((row?.max_order || 0) + 1);
    const activeValue = active === 'on' ? 1 : 0;

    db.run(`INSERT INTO faqs (question_ar, question_en, answer_ar, answer_en, display_order, active) 
            VALUES (?, ?, ?, ?, ?, ?)`,
      [question_ar, question_en, answer_ar, answer_en, order, activeValue],
      (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/admin?view=faqs&error=add_failed');
        }
        res.redirect('/admin?view=faqs');
      }
    );
  });
});

app.post('/admin/faqs/:id/edit', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
  const faqId = req.params.id;
  const { question_ar, question_en, answer_ar, answer_en, display_order, active } = req.body;

  if (!question_ar || !question_en || !answer_ar || !answer_en) {
    return res.redirect('/admin?view=faqs&error=missing_fields');
  }

  const activeValue = active === 'on' ? 1 : 0;

  db.run(`UPDATE faqs SET question_ar = ?, question_en = ?, answer_ar = ?, answer_en = ?, 
          display_order = ?, active = ? WHERE id = ?`,
    [question_ar, question_en, answer_ar, answer_en, display_order || 0, activeValue, faqId],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=faqs&error=edit_failed');
      }
      res.redirect('/admin?view=faqs');
    }
  );
});

app.post('/admin/faqs/:id/delete', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
  const faqId = req.params.id;

  db.run("DELETE FROM faqs WHERE id = ?", [faqId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete FAQ' });
    }
    res.json({ success: true });
  });
});

app.post('/admin/policies/:id/update', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
  const policyId = req.params.id;
  const { title_ar, title_en, content_ar, content_en, active } = req.body;

  if (!title_ar || !title_en) {
    return res.redirect('/admin?view=policies&error=missing_fields');
  }

  const activeValue = active === 'on' ? 1 : 0;

  db.run(`UPDATE policies SET title_ar = ?, title_en = ?, content_ar = ?, content_en = ?, active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
    [title_ar, title_en, content_ar || '', content_en || '', activeValue, policyId],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=policies&error=update_failed');
      }
      res.redirect('/admin?view=policies&success=policy_updated');
    }
  );
});


app.post('/admin/policies/:id/delete', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
  const policyId = req.params.id;

  db.run("DELETE FROM policies WHERE id = ?", [policyId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete policy' });
    }
    res.json({ success: true });
  });
});

// Product images admin routes
app.post('/admin/products/:id/images/add', requireAdmin, requirePermission('can_manage_products'), upload.array('images', 10), (req, res) => {
  const productId = req.params.id;

  if (!req.files || req.files.length === 0) {
    return res.redirect('/admin?view=products&error=no_images');
  }

  let uploaded = 0;
  req.files.forEach((file, index) => {
    const imageUrl = '/uploads/' + file.filename;
    db.run("INSERT INTO product_images (product_id, image_path, sort_order) VALUES (?, ?, ?)",
      [productId, imageUrl, index + 1],
      (err) => {
        if (!err) uploaded++;
        if (uploaded === req.files.length || err) {
          res.redirect('/admin?view=products');
        }
      }
    );
  });
});

app.post('/admin/products/:id/images/:imageId/delete', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const imageId = req.params.imageId;

  db.run("DELETE FROM product_images WHERE id = ?", [imageId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete image' });
    }
    res.json({ success: true });
  });
});

// Product detail page
// Product detail page
app.get('/product/:id', (req, res) => {
  const productId = req.params.id;
  const lang = req.session.lang || 'ar';
  const selectedVariantId = req.query.variant || null;

  db.get("SELECT * FROM products WHERE id = ?", [productId], (err, product) => {
    if (err || !product) {
      return res.redirect('/products');
    }

    // If viewing a child variation directly, redirect to parent with variant query param
    if (product.parent_id) {
      return res.redirect(`/product/${product.parent_id}?variant=${product.id}`);
    }

    // It's a parent product (or standalone). Fetch variations (children).
    db.all("SELECT * FROM products WHERE parent_id = ? AND active = 1 ORDER BY price_jd ASC", [product.id], (err, variations) => {
      if (err) variations = [];

      // If query param ?variant=ID exists, find that variation. 
      // Otherwise default to the first one (cheapest usually due to sort) or the parent itself if no variants.
      let selectedVariant = null;
      if (selectedVariantId) {
        selectedVariant = variations.find(v => v.id == selectedVariantId);
      }

      // If not found or not specified, pick the first connected variation (if any)
      if (!selectedVariant && variations.length > 0) {
        selectedVariant = variations[0];
      }

      // If no variations exist at all, we just show the parent product as is (standalone)
      const currentProductDisplay = selectedVariant || product;

      // Get all images for this product (Parent images usually, maybe variation images too?)
      // For now, let's just get Parent images. 
      // EXTENSION: We could get images for specific variation if added.
      db.all("SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC", [product.id], (err, images) => {
        if (err) images = [];

        // If no gallery images, use main image_url as first image
        if (images.length === 0 && product.image_url) {
          images = [{ image_path: product.image_url, image_url: product.image_url, sort_order: 0 }];
        }

        // Get reviews (aggregated for Parent)
        db.all(`SELECT r.*, u.name as user_name 
                FROM reviews r 
                JOIN users u ON r.user_id = u.id 
                WHERE r.product_id = ? OR r.product_id IN (SELECT id FROM products WHERE parent_id = ?)
                ORDER BY r.created_at DESC`,
          [product.id, product.id],
          (err, reviews) => {
            if (err) reviews = [];

            // Calculate avgRating - for parent, aggregate all reviews
            product.reviews = reviews || [];
            if (product.reviews.length > 0) {
              const sum = product.reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
              product.avgRating = Number((sum / product.reviews.length).toFixed(1));
            } else {
              product.avgRating = 0;
            }
            product.reviewCount = Number(product.reviews.length) || 0;

            // Check eligibility (Deliveries for Parent OR any Child)
            const userId = req.session.user ? req.session.user.id : null;
            let canReview = false;
            let userReview = null;

            const checkReviewEligibility = () => {
              const translateProductType = (type, userLang) => {
                if (!type) return type;
                const typeKey = type.toLowerCase().replace(/\s+/g, '-');
                const langKey = userLang || 'ar';
                if (translations[langKey] && translations[langKey][typeKey]) {
                  return translations[langKey][typeKey];
                }
                return type;
              };

              const title = lang === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar);

              res.render('product-detail', {
                title,
                product, // Parent info
                variations, // Array of children
                selectedVariant, // Currently selected (or default)
                images,
                reviews,
                user: req.session.user || null,
                translateProductType,
                lang,
                canReview,
                userReview,
                query: req.query
              });
            };

            if (userId) {
              db.all(`SELECT id, status FROM orders 
                        WHERE user_id = ? AND (product_id = ? OR product_id IN (SELECT id FROM products WHERE parent_id = ?))
                        ORDER BY id DESC`,
                [userId, product.id, product.id],
                (err, orders) => {
                  if (!err && orders && orders.length > 0) {
                    for (const order of orders) {
                      const status = String(order.status || '').toLowerCase();
                      // Check for various forms of "delivered"
                      if (status.includes('delivered') || status.includes('تم التسليم')) {
                        canReview = true;
                        break;
                      }
                    }
                  }

                  if (canReview) {
                    db.get("SELECT * FROM reviews WHERE user_id = ? AND (product_id = ? OR product_id IN (SELECT id FROM products WHERE parent_id = ?))",
                      [userId, product.id, product.id],
                      (err, review) => {
                        if (!err && review) userReview = review;
                        checkReviewEligibility();
                      });
                  } else {
                    checkReviewEligibility();
                  }
                });
            } else {
              checkReviewEligibility();
            }
          });
      });
    });
  });
});

// Payment proof view route
app.get('/admin/orders/:id/proof', requireAdmin, (req, res) => {
  const orderId = req.params.id;
  const lang = req.session.lang || 'ar';

  db.get(`SELECT pp.*, o.order_number, u.name as user_name, u.email as user_email 
          FROM payment_proofs pp 
          JOIN orders o ON pp.order_id = o.id 
          JOIN users u ON pp.user_id = u.id 
          WHERE pp.order_id = ? 
          ORDER BY pp.created_at DESC 
          LIMIT 1`,
    [orderId],
    (err, proof) => {
      if (err || !proof) {
        return res.status(404).send(lang === 'ar' ? 'لم يتم العثور على إثبات الدفع' : 'Payment proof not found');
      }
      res.render('payment-proof', { title: lang === 'ar' ? 'إثبات الدفع' : 'Payment Proof', proof });
    }
  );
});

// User ticket reply route
app.post('/support/ticket/:id/reply', (req, res) => {
  const ticketId = req.params.id;
  const { message } = req.body;
  const userId = req.session.user?.id;
  const lang = req.session.lang || 'ar';

  if (!message || !message.trim()) {
    return res.redirect('/support?error=reply_required');
  }

  // Check if user owns the ticket or if it's anonymous
  db.get("SELECT * FROM tickets WHERE id = ?", [ticketId], (err, ticket) => {
    if (err || !ticket) {
      return res.redirect('/support?error=ticket_not_found');
    }

    // Only allow reply if ticket is Open or In Progress
    if (ticket.status === 'Closed') {
      return res.redirect('/support?error=ticket_closed');
    }

    // Check ownership (user_id match for logged-in users)
    if (userId && ticket.user_id !== userId) {
      return res.redirect('/support?error=unauthorized');
    }

    // Add user message to thread
    db.run("INSERT INTO ticket_messages (ticket_id, sender_type, sender_id, message) VALUES (?, ?, ?, ?)",
      [ticketId, 'user', userId || null, message.trim()],
      (err) => {
        if (err) {
          console.error('Error creating ticket message:', err);
          return res.redirect('/support?error=reply_failed');
        }

        // Update ticket status to In Progress if it was Open
        if (ticket.status === 'Open') {
          db.run("UPDATE tickets SET status = 'In Progress' WHERE id = ?", [ticketId]);
        }

        res.redirect('/support?success=reply_sent');
      }
    );
  });
});

// Email request status update
app.post('/admin/email-requests/:id/status', requireAdmin, requirePermission('can_manage_tickets'), (req, res) => {
  const requestId = req.params.id;
  const { status, admin_notes } = req.body;

  const allowedStatuses = ['Pending', 'Responded', 'Closed'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  if (status === 'Closed') {
    db.run("DELETE FROM email_requests WHERE id = ?", [requestId], (err) => {
      if (err) {
        console.error('Error deleting email request:', err);
        return res.status(500).json({ error: 'Failed to delete request' });
      }
      res.json({ success: true, deleted: true });
    });
  } else {
    db.run("UPDATE email_requests SET status = ?, admin_notes = ? WHERE id = ?",
      [status, admin_notes || null, requestId],
      (err) => {
        if (err) {
          console.error('Error updating email request:', err);
          return res.status(500).json({ error: 'Failed to update status' });
        }
        res.json({ success: true });
      }
    );
  }
});

// FAQ page
app.get('/faq', (req, res) => {
  const lang = req.session.lang || 'ar';

  db.all("SELECT * FROM faqs WHERE active = 1 ORDER BY display_order ASC", [], (err, faqs) => {
    if (err) faqs = [];
    const title = lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ';
    res.render('faq', { title, faqs });
  });
});

// Order summary page (after payment proof submission)
app.get('/order-summary/:orderId', requireUser, (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.session.user.id;
  const lang = req.session.lang || 'ar';

  db.get(`SELECT o.*, p.name_ar, p.name_en, p.platform, p.type 
          FROM orders o 
          JOIN products p ON o.product_id = p.id 
          WHERE o.id = ? AND o.user_id = ?`,
    [orderId, userId],
    (err, order) => {
      if (err || !order) {
        return res.redirect('/my-orders?error=order_not_found');
      }

      const title = lang === 'ar' ? 'ملخص الطلب' : 'Order Summary';
      const query = req.query; // For success/error messages
      res.render('order-summary', { title, order, lang, query });
    }
  );
});

// Ticket deletion routes
app.post('/support/ticket/:id/delete', (req, res) => {
  const ticketId = req.params.id;
  const userId = req.session.user?.id;
  const lang = req.session.lang || 'ar';

  if (!userId) {
    return res.redirect('/login');
  }

  // Check if ticket belongs to user and is closed
  db.get("SELECT * FROM tickets WHERE id = ? AND user_id = ?", [ticketId, userId], (err, ticket) => {
    if (err || !ticket) {
      const errorMsg = lang === 'ar' ? 'التذكرة غير موجودة' : 'Ticket not found';
      return res.redirect(`/support?error=${encodeURIComponent(errorMsg)}`);
    }

    if (ticket.status !== 'Closed') {
      const errorMsg = lang === 'ar' ? 'يمكن حذف التذاكر المغلقة فقط' : 'Only closed tickets can be deleted';
      return res.redirect(`/support?error=${encodeURIComponent(errorMsg)}`);
    }

    // Delete ticket messages first, then ticket
    db.run("DELETE FROM ticket_messages WHERE ticket_id = ?", [ticketId], (err) => {
      if (err) {
        console.error('Error deleting ticket messages:', err);
      }

      db.run("DELETE FROM tickets WHERE id = ?", [ticketId], (err) => {
        if (err) {
          console.error('Error deleting ticket:', err);
          const errorMsg = lang === 'ar' ? 'فشل حذف التذكرة' : 'Failed to delete ticket';
          return res.redirect(`/support?error=${encodeURIComponent(errorMsg)}`);
        }

        const successMsg = lang === 'ar' ? 'تم حذف التذكرة بنجاح' : 'Ticket deleted successfully';
        res.redirect(`/support?success=${encodeURIComponent(successMsg)}`);
      });
    });
  });
});

app.post('/admin/tickets/:id/delete', requireAdmin, requirePermission('can_manage_tickets'), (req, res) => {
  const ticketId = req.params.id;
  const lang = req.session.lang || 'ar';

  // Delete ticket messages first, then ticket
  db.run("DELETE FROM ticket_messages WHERE ticket_id = ?", [ticketId], (err) => {
    if (err) {
      console.error('Error deleting ticket messages:', err);
    }

    db.run("DELETE FROM tickets WHERE id = ?", [ticketId], (err) => {
      if (err) {
        console.error('Error deleting ticket:', err);
        const errorMsg = lang === 'ar' ? 'فشل حذف التذكرة' : 'Failed to delete ticket';
        return res.redirect(`/admin?view=tickets&error=${encodeURIComponent(errorMsg)}`);
      }

      const successMsg = lang === 'ar' ? 'تم حذف التذكرة بنجاح' : 'Ticket deleted successfully';
      res.redirect(`/admin?view=tickets&success=${encodeURIComponent(successMsg)}`);
    });
  });
});

// Slideshow Admin Routes
app.get('/admin/slideshow', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const lang = req.session.lang || 'ar';
  db.all("SELECT * FROM slideshow ORDER BY display_order ASC, id ASC", [], (err, slides) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch slideshow' });
    }
    const title = lang === 'ar' ? 'إدارة السلايدشو' : 'Slideshow Management';
    res.render('admin-dashboard', {
      title,
      view: 'slideshow',
      slideshow: slides || [],
      products: [],
      orders: [],
      tickets: [],
      discounts: [],
      stats: {},
      search: '',
      statusFilter: '',
      paymentFilter: '',
      success: req.query.success || null,
      error: req.query.error || null
    });
  });
});

app.post('/admin/slideshow/:id/update', requireAdmin, requirePermission('can_manage_products'), upload.single('image'), (req, res) => {
  const slideId = req.params.id;
  const { title_ar, title_en, link_url, display_order, active } = req.body;
  const lang = req.session.lang || 'ar';

  db.get("SELECT * FROM slideshow WHERE id = ?", [slideId], (err, slide) => {
    if (err || !slide) {
      return res.redirect('/admin?view=slideshow&error=slide_not_found');
    }

    let imageUrl = slide.image_url;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const isActive = active === 'on' || active === '1' ? 1 : 0;
    const order = parseInt(display_order) || 0;

    // Check max slides if activating
    if (isActive && !slide.active) {
      db.get("SELECT COUNT(*) as count FROM slideshow WHERE active = 1", [], (err, row) => {
        if (!err && row.count >= 5) {
          return res.redirect('/admin?view=slideshow&error=max_slides');
        }
        updateSlide();
      });
    } else {
      updateSlide();
    }

    function updateSlide() {
      db.run(`UPDATE slideshow SET image_url = ?, title_ar = ?, title_en = ?, link_url = ?, display_order = ?, active = ? WHERE id = ?`,
        [imageUrl, title_ar || '', title_en || '', link_url || '', order, isActive, slideId],
        (err) => {
          if (err) {
            console.error(err);
            return res.redirect('/admin?view=slideshow&error=update_failed');
          }
          res.redirect('/admin?view=slideshow&success=slide_updated');
        }
      );
    }
  });
});

app.post('/admin/slideshow/:id/delete', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const slideId = req.params.id;

  db.run("DELETE FROM slideshow WHERE id = ?", [slideId], (err) => {
    if (err) {
      console.error(err);
      return res.redirect('/admin?view=slideshow&error=delete_failed');
    }
    res.redirect('/admin?view=slideshow&success=slide_deleted');
  });
});

app.post('/admin/slideshow/:id/toggle', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const slideId = req.params.id;

  db.get("SELECT * FROM slideshow WHERE id = ?", [slideId], (err, slide) => {
    if (err || !slide) {
      return res.redirect('/admin?view=slideshow&error=slide_not_found');
    }

    const newActive = slide.active === 1 ? 0 : 1;

    // Check max slides if activating
    if (newActive === 1) {
      db.get("SELECT COUNT(*) as count FROM slideshow WHERE active = 1", [], (err, row) => {
        if (!err && row.count >= 5) {
          return res.redirect('/admin?view=slideshow&error=max_slides');
        }
        toggleSlide();
      });
    } else {
      toggleSlide();
    }

    function toggleSlide() {
      db.run("UPDATE slideshow SET active = ? WHERE id = ?", [newActive, slideId], (err) => {
        if (err) {
          console.error(err);
          return res.redirect('/admin?view=slideshow&error=toggle_failed');
        }
        res.redirect('/admin?view=slideshow&success=slide_toggled');
      });
    }
  });
});

// Payment methods add route moved to routes/admin/payment-methods.js

app.post('/admin/payment-methods/:id/update', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const methodId = req.params.id;
  const { name_ar, name_en, instructions_ar, instructions_en, fee_amount, fee_percent, requires_proof, active, display_order } = req.body;
  const lang = req.session.lang || 'ar';

  const isActive = active === 'on' || active === '1' ? 1 : 0;
  const needsProof = requires_proof === 'on' || requires_proof === '1' ? 1 : 0;
  const feeAmt = parseFloat(fee_amount) || 0;
  const feePct = parseFloat(fee_percent) || 0;
  const order = parseInt(display_order) || 0;

  db.run(`UPDATE payment_methods SET name_ar = ?, name_en = ?, instructions_ar = ?, instructions_en = ?, fee_amount = ?, fee_percent = ?, requires_proof = ?, active = ?, display_order = ? WHERE id = ?`,
    [name_ar, name_en, instructions_ar || '', instructions_en || '', feeAmt, feePct, needsProof, isActive, order, methodId],
    (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=payment-methods&error=update_failed');
      }
      res.redirect('/admin?view=payment-methods&success=method_updated');
    }
  );
});

app.post('/admin/payment-methods/:id/delete', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const methodId = req.params.id;

  db.run("DELETE FROM payment_methods WHERE id = ?", [methodId], (err) => {
    if (err) {
      console.error(err);
      return res.redirect('/admin?view=payment-methods&error=delete_failed');
    }
    res.redirect('/admin?view=payment-methods&success=method_deleted');
  });
});

app.post('/admin/payment-methods/:id/toggle', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const methodId = req.params.id;

  db.get("SELECT * FROM payment_methods WHERE id = ?", [methodId], (err, method) => {
    if (err || !method) {
      return res.redirect('/admin?view=payment-methods&error=method_not_found');
    }

    const newActive = method.active === 1 ? 0 : 1;

    db.run("UPDATE payment_methods SET active = ? WHERE id = ?", [newActive, methodId], (err) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=payment-methods&error=toggle_failed');
      }
      res.redirect('/admin?view=payment-methods&success=method_toggled');
    });
  });
});

// Add a test route to verify routing works
app.post('/admin/test-route', (req, res) => {
  console.log('[TEST] POST /admin/test-route hit');
  res.json({ success: true, message: 'Test route works!' });
});

// ====================================================
// FEEDBACK SYSTEM
// ====================================================
app.get('/feedback', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'ملاحظات' : 'Feedback';
  const user = req.session.user || null;

  res.render('feedback', {
    title,
    lang,
    user,
    error: null,
    success: null
  });
});

// Helper function to get client IP
function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0] ||
    req.headers['x-real-ip'] ||
    req.connection.remoteAddress ||
    req.socket.remoteAddress ||
    'unknown';
}

// Rate limiting middleware helper
function checkRateLimit(ip, endpoint, maxRequests = 5, windowHours = 1, callback) {
  const now = new Date().toISOString();
  const windowStart = new Date(Date.now() - windowHours * 60 * 60 * 1000).toISOString();

  db.get(`SELECT count, last_request FROM rate_limits 
          WHERE ip_address = ? AND endpoint = ? AND last_request > ?`,
    [ip, endpoint, windowStart],
    (err, row) => {
      if (err) {
        console.error('Rate limit check error:', err);
        return callback(true); // Allow on error
      }

      if (row && row.count >= maxRequests) {
        return callback(false); // Rate limited
      }

      // Update or insert rate limit record
      if (row) {
        db.run(`UPDATE rate_limits SET count = count + 1, last_request = ? 
                WHERE ip_address = ? AND endpoint = ?`,
          [now, ip, endpoint],
          () => callback(true)
        );
      } else {
        db.run(`INSERT INTO rate_limits (ip_address, endpoint, count, last_request) 
                VALUES (?, ?, 1, ?)`,
          [ip, endpoint, now],
          () => callback(true)
        );
      }
    }
  );
}

app.post('/feedback', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'ملاحظات' : 'Feedback';
  const { name, email, topic, message, website } = req.body; // website is honeypot
  const userId = req.session.user ? req.session.user.id : null;
  const clientIP = getClientIP(req);

  // Honeypot check - if filled, silently reject (bot detected)
  if (website && website.trim() !== '') {
    console.log('[SPAM] Honeypot triggered for IP:', clientIP);
    // Silently return success to avoid revealing honeypot
    const success = lang === 'ar'
      ? 'تم إرسال الملاحظة بنجاح! شكراً لك على ملاحظاتك.'
      : 'Feedback submitted successfully! Thank you for your feedback.';
    return res.render('feedback', { title, lang, user: req.session.user || null, error: null, success });
  }

  // IP-based rate limiting (5 per hour)
  checkRateLimit(clientIP, '/feedback', 5, 1, (allowed) => {
    if (!allowed) {
      const error = lang === 'ar'
        ? 'تم تجاوز الحد الأقصى لعدد الطلبات. يرجى المحاولة لاحقاً.'
        : 'Rate limit exceeded. Please try again later.';
      return res.render('feedback', { title, lang, user: req.session.user || null, error, success: null });
    }

    // Validation
    if (!topic || !['bug', 'suggestion', 'order', 'other'].includes(topic)) {
      const error = lang === 'ar'
        ? 'يرجى اختيار موضوع صحيح.'
        : 'Please select a valid topic.';
      return res.render('feedback', { title, lang, user: req.session.user || null, error, success: null });
    }

    if (!message || message.trim().length < 10) {
      const error = lang === 'ar'
        ? 'الرسالة يجب أن تكون 10 أحرف على الأقل.'
        : 'Message must be at least 10 characters.';
      return res.render('feedback', { title, lang, user: req.session.user || null, error, success: null });
    }

    if (message.trim().length > 2000) {
      const error = lang === 'ar'
        ? 'الرسالة طويلة جداً (الحد الأقصى 2000 حرف).'
        : 'Message is too long (maximum 2000 characters).';
      return res.render('feedback', { title, lang, user: req.session.user || null, error, success: null });
    }

    // Strip HTML tags from message
    const cleanMessage = message.trim().replace(/<[^>]*>/g, '');

    // Get user info if logged in
    let finalName = (name || '').trim();
    let finalEmail = (email || '').trim();

    if (userId) {
      db.get("SELECT name, email FROM users WHERE id = ?", [userId], (err, user) => {
        if (!err && user) {
          finalName = finalName || user.name || '';
          finalEmail = finalEmail || user.email || '';
        }
        saveFeedback();
      });
    } else {
      saveFeedback();
    }

    function saveFeedback() {
      // Map topic to subject for email
      const topicMap = {
        bug: lang === 'ar' ? 'خطأ' : 'Bug',
        suggestion: lang === 'ar' ? 'اقتراح' : 'Suggestion',
        order: lang === 'ar' ? 'مشكلة في الطلب' : 'Order Issue',
        other: lang === 'ar' ? 'أخرى' : 'Other'
      };
      const subject = topicMap[topic] || 'Other';

      // Save to database
      db.run(`INSERT INTO feedback (user_id, name, email, subject, message, rating) 
              VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, finalName || null, finalEmail || null, subject, cleanMessage, null],
        function (err) {
          if (err) {
            console.error('Error saving feedback:', err);
            const error = lang === 'ar'
              ? 'حدث خطأ أثناء حفظ الملاحظة. يرجى المحاولة مرة أخرى.'
              : 'An error occurred while saving feedback. Please try again.';
            return res.render('feedback', { title, lang, user: req.session.user || null, error, success: null });
          }

          // Send email to admin
          const adminEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_NOTIFY_EMAIL || 'support@gamingzone.com';
          const emailSubject = `[Gaming Zone Feedback] ${subject}`;
          const emailText = `New feedback received:\n\nName: ${finalName || 'N/A'}\nEmail: ${finalEmail || 'N/A'}\nUser ID: ${userId || 'Guest'}\nTopic: ${subject}\nIP: ${clientIP}\n\nMessage:\n${cleanMessage}`;
          const emailHtml = `
            <h2>New Feedback Received</h2>
            <p><strong>Name:</strong> ${finalName || 'N/A'}</p>
            <p><strong>Email:</strong> ${finalEmail || 'N/A'}</p>
            <p><strong>User ID:</strong> ${userId || 'Guest'}</p>
            <p><strong>Topic:</strong> ${subject}</p>
            <p><strong>IP:</strong> ${clientIP}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${cleanMessage}</p>
            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          `;

          sendEmail(adminEmail, emailSubject, emailText, emailHtml).then((sent) => {
            if (!sent) {
              console.log('⚠️  Feedback saved but email notification failed.');
            }
          });

          const success = lang === 'ar'
            ? 'تم إرسال الملاحظة بنجاح! شكراً لك على ملاحظاتك.'
            : 'Feedback submitted successfully! Thank you for your feedback.';
          res.render('feedback', { title, lang, user: req.session.user || null, error: null, success });
        }
      );
    }
  });
});

// ====================================================
// REQUEST GAME FEATURE
// ====================================================
app.get('/request-game', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'طلب إضافة لعبة' : 'Request a Game';
  const user = req.session.user || null;

  res.render('request-game', {
    title,
    lang,
    user,
    error: null,
    success: null
  });
});

app.post('/request-game', (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'طلب إضافة لعبة' : 'Request a Game';
  const { name, platform, region, edition, budget, notes } = req.body;
  const userId = req.session.user ? req.session.user.id : null;

  // Validation
  if (!name || name.trim().length < 2) {
    const error = lang === 'ar'
      ? 'اسم اللعبة مطلوب (حرفين على الأقل).'
      : 'Game name is required (at least 2 characters).';
    return res.render('request-game', { title, lang, user: req.session.user || null, error, success: null });
  }

  if (!platform || !['PS4', 'PS5', 'PC', 'Xbox'].includes(platform)) {
    const error = lang === 'ar'
      ? 'المنصة مطلوبة (PS4, PS5, PC, أو Xbox).'
      : 'Platform is required (PS4, PS5, PC, or Xbox).';
    return res.render('request-game', { title, lang, user: req.session.user || null, error, success: null });
  }

  // Save to database
  db.run(`INSERT INTO game_requests (user_id, name, platform, region, edition, budget, notes, status) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [userId, name.trim(), platform, region ? region.trim() : null, edition ? edition.trim() : null, budget ? parseFloat(budget) : null, notes ? notes.trim() : null, 'new'],
    function (err) {
      if (err) {
        console.error('Error saving game request:', err);
        const error = lang === 'ar'
          ? 'حدث خطأ أثناء حفظ الطلب. يرجى المحاولة مرة أخرى.'
          : 'An error occurred while saving request. Please try again.';
        return res.render('request-game', { title, lang, user: req.session.user || null, error, success: null });
      }

      // Send email to admin
      const adminEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_NOTIFY_EMAIL || 'support@gamingzone.com';
      const emailSubject = `[Gaming Zone] New Game Request: ${name.trim()}`;
      const emailText = `New game request received:\n\nGame: ${name.trim()}\nPlatform: ${platform}\nRegion: ${region || 'N/A'}\nEdition: ${edition || 'N/A'}\nBudget: ${budget || 'N/A'} JD\nUser ID: ${userId || 'Guest'}\n\nNotes:\n${notes || 'N/A'}`;
      const emailHtml = `
        <h2>New Game Request</h2>
        <p><strong>Game Name:</strong> ${name.trim()}</p>
        <p><strong>Platform:</strong> ${platform}</p>
        <p><strong>Region:</strong> ${region || 'N/A'}</p>
        <p><strong>Edition/Type:</strong> ${edition || 'N/A'}</p>
        <p><strong>Budget:</strong> ${budget || 'N/A'} JD</p>
        <p><strong>User ID:</strong> ${userId || 'Guest'}</p>
        <p><strong>Notes:</strong></p>
        <p style="white-space: pre-wrap;">${notes || 'N/A'}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      `;

      sendEmail(adminEmail, emailSubject, emailText, emailHtml).then((sent) => {
        if (!sent) {
          console.log('⚠️  Game request saved but email notification failed.');
        }
      });

      const success = lang === 'ar'
        ? 'تم إرسال الطلب بنجاح! سنقوم بمراجعته وإضافته قريباً إن أمكن.'
        : 'Request submitted successfully! We will review it and add it soon if possible.';
      res.render('request-game', { title, lang, user: req.session.user || null, error: null, success });
    }
  );
});

// Admin: Game Requests List
app.get('/admin/game-requests', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const lang = req.session.lang || 'ar';
  const title = lang === 'ar' ? 'طلبات الألعاب' : 'Game Requests';

  db.all(`SELECT gr.*, u.name as user_name, u.email as user_email 
          FROM game_requests gr 
          LEFT JOIN users u ON gr.user_id = u.id 
          ORDER BY gr.created_at DESC`,
    [],
    (err, requests) => {
      if (err) {
        console.error('Error fetching game requests:', err);
        requests = [];
      }

      res.render('admin-game-requests', {
        title,
        lang,
        requests: requests || [],
        user: req.session.user,
        adminRole: req.session.adminRole || null,
        query: req.query
      });
    }
  );
});

// Admin: Update Game Request Status
app.post('/admin/game-requests/:id/status', requireAdmin, requirePermission('can_manage_products'), (req, res) => {
  const requestId = req.params.id;
  const { status } = req.body;
  const lang = req.session.lang || 'ar';

  const allowedStatuses = ['new', 'seen', 'added', 'rejected'];
  if (!allowedStatuses.includes(status)) {
    return res.redirect('/admin/game-requests?error=invalid_status');
  }

  db.run("UPDATE game_requests SET status = ? WHERE id = ?", [status, requestId], (err) => {
    if (err) {
      console.error('Error updating game request status:', err);
      return res.redirect('/admin/game-requests?error=update_failed');
    }

    const success = lang === 'ar' ? 'تم تحديث الحالة بنجاح' : 'Status updated successfully';
    res.redirect(`/admin/game-requests?success=${encodeURIComponent(success)}`);
  });
});
// Admin: Update Wallet Top-up Status
app.post('/admin/topups/:id/status', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
  const topupId = req.params.id;
  const { status, admin_notes } = req.body;
  const lang = req.session.lang || 'ar';

  const allowedStatuses = ['Pending', 'Approved', 'Rejected'];
  if (!allowedStatuses.includes(status)) {
    return res.redirect('/admin?view=topups&error=invalid_status');
  }

  // Get current topup request and user info
  db.get("SELECT r.*, u.email as user_email, u.name as user_name FROM wallet_topup_requests r LEFT JOIN users u ON r.user_id = u.id WHERE r.id = ?", [topupId], (err, topup) => {
    if (err || !topup) {
      console.error('Error fetching topup request:', err);
      return res.redirect('/admin?view=topups&error=not_found');
    }

    if (topup.status !== 'Pending') {
      return res.redirect('/admin?view=topups&error=already_processed');
    }

    db.run("UPDATE wallet_topup_requests SET status = ?, admin_notes = ? WHERE id = ?",
      [status, admin_notes || null, topupId],
      (err) => {
        if (err) {
          console.error('Error updating topup status:', err);
          return res.redirect('/admin?view=topups&error=update_failed');
        }

        if (status === 'Approved') {
          // Add funds to user wallet
          db.run("UPDATE users SET store_credit = COALESCE(store_credit, 0) + ? WHERE id = ?", [topup.amount, topup.user_id], (err) => {
            if (err) {
              console.error('Error adding funds to user:', err);
            } else {
              // Log transaction
              db.run(`INSERT INTO wallet_transactions (user_id, amount, type, ref, note) VALUES (?, ?, 'topup', ?, ?)`,
                [topup.user_id, topup.amount, `topup_${topupId}`, `Admin approved top-up #${topupId}`]);
            }
          });
        }

        const success = lang === 'ar' ? 'تم تحديث حالة الشحن بنجاح' : 'Top-up status updated successfully';

        // Send email notification to user
        if (topup && topup.user_email) {
          const subject = status === 'Approved'
            ? (lang === 'en' ? 'Top-up Request Approved' : 'تمت الموافقة على طلب الشحن')
            : (lang === 'en' ? 'Top-up Request Rejected' : 'تم رفض طلب الشحن');

          const emailText = status === 'Approved'
            ? (lang === 'en' ? `Your top-up request for ${topup.amount} JD has been approved. Your wallet has been credited.` : `تمت الموافقة على طلب شحن محفظتك بقيمة ${topup.amount} دينار. تم إضافة الرصيد إلى محفظتك بنجاح.`)
            : (lang === 'en' ? `Your top-up request for ${topup.amount} JD was rejected. ${admin_notes ? 'Reason: ' + admin_notes : ''}` : `تم رفض طلب شحن محفظتك بقيمة ${topup.amount} دينار. ${admin_notes ? 'السبب: ' + admin_notes : ''}`);

          const title = status === 'Approved'
            ? (lang === 'en' ? 'Request Approved' : 'تمت الموافقة على الطلب')
            : (lang === 'en' ? 'Request Rejected' : 'تم رفض الطلب');

          const content = `
            <tr>
              <td style="padding: 40px;">
                <h2 style="margin: 0 0 15px 0; color: ${status === 'Approved' ? '#10b981' : '#ef4444'}; font-size: 20px; font-weight: 700; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                  ${status === 'Approved' ? (lang === 'en' ? 'Payment Approved!' : 'تم تأكيد الدفع!') : (lang === 'en' ? 'Request Rejected' : 'تم رفض الطلب')}
                </h2>
                <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 20px; border: 1px solid rgba(255,255,255,0.06);">
                  <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    <strong style="color: #06b6d4;">${lang === 'en' ? 'Amount:' : 'المبلغ:'}</strong> ${topup.amount} JD
                  </p>
                  <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 14px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    <strong style="color: #06b6d4;">${lang === 'en' ? 'Status:' : 'الحالة:'}</strong> ${status === 'Approved' ? (lang === 'en' ? 'Approved' : 'مقبول') : (lang === 'en' ? 'Rejected' : 'مرفوض')}
                  </p>
                  ${admin_notes ? `
                  <p style="margin: 15px 0 0 0; color: #f59e0b; font-size: 13px; font-style: italic; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                    <strong>${lang === 'en' ? 'Note from Admin:' : 'ملاحظة من الإدارة:'}</strong> ${admin_notes}
                  </p>
                  ` : ''}
                </div>
                ${status === 'Approved' ? `
                <p style="margin: 25px 0 0 0; color: #64748b; font-size: 13px; line-height: 1.6; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                  ${lang === 'en' ? 'The funds are now available in your store balance. Happy gaming!' : 'الرصيد متاح الآن في محفظتك. نتمنى لك تجربة ممتعة!'}
                </p>
                ` : `
                <p style="margin: 25px 0 0 0; color: #64748b; font-size: 13px; line-height: 1.6; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                  ${lang === 'en' ? 'If you believe this is an error, please contact our support team.' : 'إذا كنت تعتقد أن هذا خطأ، يرجى التواصل مع فريق الدعم.'}
                </p>
                `}
              </td>
            </tr>
          `;
          const emailHtml = buildEmailTemplate(title, content, lang);
          sendEmail(topup.user_email, subject, emailText, emailHtml);
        }

        res.redirect(`/admin?view=topups&success=${encodeURIComponent(success)}`);
      });
  });
});

// --- Chatbot System API ---
app.get('/api/chatbot/config', (req, res) => {
  const lang = req.session.lang || 'ar';
  db.get("SELECT * FROM chatbot_settings LIMIT 1", [], (err, settings) => {
    db.all("SELECT * FROM chatbot_quick_replies ORDER BY display_order ASC", [], (err, replies) => {
      res.json({
        success: true,
        enabled: settings ? settings.is_enabled === 1 : true,
        welcome: settings ? (lang === 'ar' ? settings.welcome_message_ar : settings.welcome_message_en) : 'Hello!',
        replies: (replies || []).map(r => ({
          label: lang === 'ar' ? r.label_ar : r.label_en,
          type: r.action_type,
          value: r.action_value
        }))
      });
    });
  });
});

app.get('/api/chatbot/faq/:id', (req, res) => {
  const lang = req.session.lang || 'ar';
  db.get("SELECT * FROM faqs WHERE id = ?", [req.params.id], (err, row) => {
    if (err || !row) return res.json({ success: false });
    res.json({
      success: true,
      answer: lang === 'ar' ? row.answer_ar : row.answer_en
    });
  });
});

app.post('/api/chatbot/message', (req, res) => {
  const { message } = req.body;
  const lang = req.session.lang || 'ar';
  if (!message) return res.json({ success: false });

  const userMsg = message.toLowerCase();

  db.all("SELECT * FROM chatbot_faqs WHERE is_active = 1", [], (err, chatFaqs) => {
    if (!err && chatFaqs) {
      for (const faq of chatFaqs) {
        const keywordAr = (faq.keyword_ar || '').toLowerCase();
        const keywordEn = (faq.keyword_en || '').toLowerCase();
        if ((keywordAr && userMsg.includes(keywordAr)) || (keywordEn && userMsg.includes(keywordEn))) {
          return res.json({ success: true, answer: lang === 'ar' ? faq.answer_ar : faq.answer_en });
        }
      }
    }

    // Check main faqs too just in case
    db.all("SELECT * FROM faqs", [], (err, faqs) => {
      if (!err && faqs) {
        for (const faq of faqs) {
          const qAr = (faq.question_ar || '').toLowerCase();
          const qEn = (faq.question_en || '').toLowerCase();
          if ((qAr && userMsg.includes(qAr)) || (qEn && userMsg.includes(qEn))) {
            return res.json({ success: true, answer: lang === 'ar' ? faq.answer_ar : faq.answer_en });
          }
        }
      }

      // Fallback response: guide to support
      const fallbackMsg = lang === 'en'
        ? "I'm not sure I understand. Would you like to open a support ticket?"
        : "عذراً، لم أفهم سؤالك. هل ترغب في فتح تذكرة دعم؟";

      res.json({
        success: true,
        answer: fallbackMsg,
        fallback: true
      });
    });
  });
});

// Admin Chatbot Management
app.post('/admin/chatbot/settings', requireAdmin, requirePermission('can_manage_site'), (req, res) => {
  const { is_enabled, welcome_ar, welcome_en } = req.body;
  const enabledVal = is_enabled === 'on' ? 1 : 0;
  db.run(`UPDATE chatbot_settings SET is_enabled = ?, welcome_message_ar = ?, welcome_message_en = ?, updated_at = CURRENT_TIMESTAMP`,
    [enabledVal, welcome_ar, welcome_en], (err) => {
      res.redirect('/admin?view=chatbot&success=settings_updated');
    });
});

app.post('/admin/chatbot/replies/add', requireAdmin, requirePermission('can_manage_site'), (req, res) => {
  const { label_ar, label_en, action_type, action_value, order } = req.body;
  db.run(`INSERT INTO chatbot_quick_replies (label_ar, label_en, action_type, action_value, display_order) VALUES (?, ?, ?, ?, ?)`,
    [label_ar, label_en, action_type, action_value, parseInt(order) || 0], (err) => {
      res.redirect('/admin?view=chatbot&success=reply_added');
    });
});

app.post('/admin/chatbot/replies/:id/delete', requireAdmin, requirePermission('can_manage_site'), (req, res) => {
  db.run(`DELETE FROM chatbot_quick_replies WHERE id = ?`, [req.params.id], (err) => {
    res.redirect('/admin?view=chatbot&success=reply_deleted');
  });
});

app.post('/admin/chatbot/faqs/add', requireAdmin, requirePermission('can_manage_site'), (req, res) => {
  const { keyword_ar, keyword_en, answer_ar, answer_en } = req.body;
  db.run(`INSERT INTO chatbot_faqs (keyword_ar, keyword_en, answer_ar, answer_en, is_active) VALUES (?, ?, ?, ?, 1)`,
    [keyword_ar, keyword_en, answer_ar, answer_en], (err) => {
      res.redirect('/admin?view=chatbot&success=faq_added');
    });
});

app.post('/admin/chatbot/faqs/:id/delete', requireAdmin, requirePermission('can_manage_site'), (req, res) => {
  db.run(`DELETE FROM chatbot_faqs WHERE id = ?`, [req.params.id], (err) => {
    res.redirect('/admin?view=chatbot&success=faq_deleted');
  });
});

// Newsletter and SMTP diagnostic routes have been moved to routes/admin/newsletter.js


// --- Newsletter System API ---
app.post('/api/newsletter/subscribe', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, error: 'Email is required' });

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email format' });
  }

  // Check if already subscribed
  db.get("SELECT * FROM newsletter_subscribers WHERE email = ?", [email], (err, row) => {
    if (err) {
      console.error('Database error checking newsletter subscription:', err);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }

    if (row) {
      if (row.is_active === 0) {
        // Resubscribe
        db.run("UPDATE newsletter_subscribers SET is_active = 1, subscribed_at = CURRENT_TIMESTAMP WHERE email = ?", [email], (err) => {
          if (err) return res.status(500).json({ success: false, error: 'Failed to subscribe' });
          return res.json({ success: true, message: 'Successfully resubscribed!' });
        });
      } else {
        return res.status(400).json({ success: false, error: 'Email is already subscribed' });
      }
    } else {
      // New subscription
      db.run("INSERT INTO newsletter_subscribers (email, is_active) VALUES (?, 1)", [email], (err) => {
        if (err) return res.status(500).json({ success: false, error: 'Failed to subscribe' });
        return res.json({ success: true, message: 'Successfully subscribed!' });
      });
    }
  });
});

// --- Analytics System API ---
app.post('/api/analytics/track', (req, res) => {
  const { event_type, event_data } = req.body;
  if (!event_type) return res.status(400).json({ success: false, error: 'event_type is required' });

  const userId = req.session?.user?.id || null;
  const ipAddress = req.headers['x-forwarded-for'] || req.connection.remoteAddress || null;
  const userAgent = req.headers['user-agent'] || null;
  const eventDataStr = event_data ? JSON.stringify(event_data) : null;

  db.run(`INSERT INTO analytics_events (user_id, event_type, event_data, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)`,
    [userId, event_type, eventDataStr, ipAddress, userAgent], (err) => {
      if (err) {
        console.error('Analytics tracking error:', err);
        return res.status(500).json({ success: false, error: 'Failed to record event' });
      }
      res.json({ success: true });
    });
});

// --- Legacy Newsletter System API ---
app.post('/newsletter/subscribe', (req, res) => {
  const { email } = req.body;
  if (!email) return res.json({ success: false, error: 'email_required' });
  db.run(`INSERT INTO newsletter_subscribers (email) VALUES (?)`, [email], (err) => {
    if (err) {
      if (err.message.includes('UNIQUE')) return res.json({ success: false, error: 'already_subscribed' });
      return res.json({ success: false, error: 'db_error' });
    }
    // TODO: Send welcome email
    res.json({ success: true });
  });
});

app.get('/newsletter/unsubscribe', (req, res) => {
  const { email } = req.query;
  const lang = req.session.lang || 'ar';

  if (!email) {
    const title = lang === 'ar' ? 'إلغاء الاشتراك' : 'Unsubscribe';
    return res.render('message', { title, message: lang === 'ar' ? 'رابط غير صالح' : 'Invalid link', type: 'error', user: req.session.user || null });
  }

  db.run(`UPDATE newsletter_subscribers SET is_active = 0 WHERE email = ?`, [email], function (err) {
    if (err) {
      console.error(err);
      const title = lang === 'ar' ? 'خطأ' : 'Error';
      return res.render('message', { title, message: lang === 'ar' ? 'حدث خطأ ما' : 'An error occurred', type: 'error', user: req.session.user || null });
    }

    // Check if any rows were affected
    if (this.changes === 0) {
      const title = lang === 'ar' ? 'إلغاء الاشتراك' : 'Unsubscribe';
      return res.render('message', { title, message: lang === 'ar' ? 'لم يتم العثور على هذا البريد الإلكتروني.' : 'Email not found.', type: 'error', user: req.session.user || null });
    }

    const title = lang === 'ar' ? 'تم إلغاء الاشتراك' : 'Unsubscribed';
    const message = lang === 'ar' ? 'لقد تم إلغاء اشتراكك بنجاح. لن تتلقى رسائل البريد الإلكتروني لدينا بعد الآن.' : 'You have been successfully unsubscribed. You will no longer receive our emails.';
    res.render('message', { title, message, type: 'success', user: req.session.user || null });
  });
});

app.post('/admin/newsletter/campaigns/add', requireAdmin, requirePermission('can_manage_site'), (req, res) => {
  const { subject_ar, subject_en, content_ar, content_en } = req.body;
  const lang = req.session.lang || 'ar';

  console.log(`[NEWSLETTER] Initiating new campaign: "${subject_en}"`);

  db.run(`INSERT INTO newsletter_campaigns (subject_ar, subject_en, content_ar, content_en, status) VALUES (?, ?, ?, ?, 'Sending')`,
    [subject_ar, subject_en, content_ar, content_en], function (err) {
      if (err) {
        console.error('[NEWSLETTER] Error creating campaign record:', err);
        return res.redirect('/admin?view=newsletter&error=Creation_Failed');
      }

      const campaignId = this.lastID;
      console.log(`[NEWSLETTER] Campaign record created with ID: ${campaignId}`);

      res.redirect('/admin?view=newsletter&success=campaign_started');

      // Start asynchronous batch sending
      db.all("SELECT id, email FROM newsletter_subscribers WHERE is_active = 1", [], (err, subscribers) => {
        if (err) {
          console.error('[NEWSLETTER] Error fetching subscribers:', err);
          db.run("UPDATE newsletter_campaigns SET status = 'Failed (DB Error)', sent_at = CURRENT_TIMESTAMP WHERE id = ?", [campaignId]);
          return;
        }

        if (!subscribers || subscribers.length === 0) {
          console.log('[NEWSLETTER] No active subscribers found. Marking campaign as sent.');
          db.run("UPDATE newsletter_campaigns SET status = 'Sent (No Subscribers)', sent_at = CURRENT_TIMESTAMP WHERE id = ?", [campaignId]);
          return;
        }

        console.log(`[NEWSLETTER] Processing ${subscribers.length} subscribers in batches...`);

        const BATCH_SIZE = 10; // Reduced for reliability
        const DELAY_MS = 2000; // 2 seconds between batches
        let currentIndex = 0;

        function processBatch() {
          const batch = subscribers.slice(currentIndex, currentIndex + BATCH_SIZE);
          if (batch.length === 0) {
            console.log(`[NEWSLETTER] Campaign ${campaignId} broadcast complete.`);
            db.run("UPDATE newsletter_campaigns SET status = 'Sent', sent_at = CURRENT_TIMESTAMP WHERE id = ?", [campaignId]);
            return;
          }

          console.log(`[NEWSLETTER] Sending batch ${Math.floor(currentIndex / BATCH_SIZE) + 1} (${batch.length} emails)...`);

          const emailPromises = batch.map(sub => {
            return new Promise((resolve) => {
              const newsletterContent = `
                <tr>
                  <td style="padding: 40px;">
                    <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 22px; font-weight: 700; text-align: left;">
                      📢 ${subject_en}
                    </h2>
                    <div style="margin: 20px 0 30px 0; color: #94a3b8; font-size: 15px; line-height: 1.8; text-align: left; white-space: pre-wrap;">${content_en}</div>

                    <div style="height: 1px; background: linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent); margin: 30px 0;"></div>

                    <h2 style="margin: 0 0 8px 0; color: #fff; font-size: 22px; font-weight: 700; text-align: right; direction: rtl;">
                      📢 ${subject_ar}
                    </h2>
                    <div style="margin: 20px 0 30px 0; color: #94a3b8; font-size: 15px; line-height: 1.8; text-align: right; direction: rtl; white-space: pre-wrap;">${content_ar}</div>

                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.04); text-align: center;">
                      <a href="${BASE_URL}/newsletter/unsubscribe?email=${encodeURIComponent(sub.email)}" style="color: #64748b; text-decoration: none; font-size: 11px;">إلغاء الاشتراك | Unsubscribe</a>
                    </div>
                  </td>
                </tr>
              `;
              const emailHtml = buildEmailTemplate('نشرة Gaming Zone', newsletterContent, 'ar');


              sendEmail(sub.email, `${subject_en} | ${subject_ar}`, content_en + '\n\n' + content_ar, emailHtml)
                .then((sent) => {
                  if (sent) {
                    db.run("INSERT INTO newsletter_send_logs (campaign_id, subscriber_id, status) VALUES (?, ?, 'Delivered')", [campaignId, sub.id]);
                  } else {
                    db.run("INSERT INTO newsletter_send_logs (campaign_id, subscriber_id, status, error_message) VALUES (?, ?, 'Failed', 'SMTP rejection or timeout')", [campaignId, sub.id]);
                  }
                  resolve();
                })
                .catch((error) => {
                  console.error(`[NEWSLETTER] Failed to send to ${sub.email}:`, error.message);
                  db.run("INSERT INTO newsletter_send_logs (campaign_id, subscriber_id, status, error_message) VALUES (?, ?, 'Failed', ?)", [campaignId, sub.id, error.message]);
                  resolve();
                });
            });
          });

          Promise.all(emailPromises).then(() => {
            currentIndex += BATCH_SIZE;
            setTimeout(processBatch, DELAY_MS);
          });
        }

        processBatch();
      });
    });
});

// --- DISCOUNTS ---
app.post('/admin/discounts/add', requireAdmin, requirePermission('can_manage_discounts'), (req, res) => {
  const { product_id, percentage, starts_at, ends_at } = req.body;
  const code = 'SALE-' + product_id + '-' + Date.now();

  db.run("INSERT INTO discounts (code, type, value, product_id, starts_at, ends_at, active, max_uses_total) VALUES (?, 'percentage', ?, ?, ?, ?, 1, 0)",
    [code, percentage, product_id, starts_at, ends_at], (err) => {
      if (err) console.error(err);
      res.redirect('/admin?view=discounts&success=Discount+Created');
    });
});

app.post('/admin/discounts/:id/update', requireAdmin, requirePermission('can_manage_discounts'), (req, res) => {
  const { id } = req.params;
  const { product_id, percentage, starts_at, ends_at } = req.body;

  db.run("UPDATE discounts SET value = ?, product_id = ?, starts_at = ?, ends_at = ? WHERE id = ?",
    [percentage, product_id, starts_at, ends_at, id], (err) => {
      if (err) console.error(err);
      res.redirect('/admin?view=discounts&success=Discount+Updated');
    });
});

app.post('/admin/discounts/:id/delete', requireAdmin, requirePermission('can_manage_discounts'), (req, res) => {
  db.run("DELETE FROM discounts WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// --- PROMO CODES ---
app.post('/admin/promo-codes/create', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') return res.status(403).json({ error: 'Access denied' });

  let { code, type, amountJD, productId, maxUses, expiresAt, isActive } = req.body;
  if (!productId) productId = null;
  if (!amountJD) amountJD = null;
  if (!maxUses) maxUses = 0;

  const activeInt = isActive === 'true' || isActive === 'on' || isActive === true ? 1 : 0;

  db.run("INSERT INTO promo_codes (code, type, amountJD, productId, maxUses, expiresAt, isActive) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [code, type, amountJD, productId, maxUses, expiresAt || null, activeInt], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
});

app.post('/admin/promo-codes/delete/:id', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') return res.status(403).json({ error: 'Access denied' });
  db.run("DELETE FROM promo_codes WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

app.post('/admin/promo-codes/toggle/:id', requireAdmin, (req, res) => {
  if (req.session.adminRole !== 'superadmin') return res.status(403).json({ error: 'Access denied' });
  db.run("UPDATE promo_codes SET isActive = NOT isActive WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// 404 handler for unmatched routes - MUST be last
app.use((req, res, next) => {
  if (req.method === 'POST' && req.path.startsWith('/admin')) {
    console.log(`\n[404 HANDLER] POST ${req.path} - Route not found!`);
    console.log(`[404] Original URL: ${req.originalUrl}`);
    console.log(`[404] Available routes should include: `);
    console.log(`  - POST / admin / slideshow / add`);
    console.log(`  - POST / admin / payment - methods / add`);
    console.log(`  - POST / admin / policies / add`);
  }
  res.status(404).send(`Cannot ${req.method} ${req.path}`);
});

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Connected to SQLite database');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use.`);
    console.error('Please kill the process using this port or choose a different port.');
    process.exit(1);
  } else {
    throw err;
  }
});

server.on('listening', () => {
  // Comprehensive route verification
  console.log('\n🔍 ROUTE REGISTRATION VERIFICATION:');
  console.log('='.repeat(60));

  const routes = [];
  const criticalPaths = [
    '/admin/slideshow/add',
    '/admin/payment-methods/add',
    '/admin/policies/add'
  ];

  // Walk the router stack comprehensively
  function walkStack(stack, prefix = '') {
    if (!stack || !Array.isArray(stack)) return;

    stack.forEach((layer, index) => {
      if (layer.route) {
        // Direct route
        const methods = Object.keys(layer.route.methods).map(m => m.toUpperCase()).join(', ');
        const path = prefix + layer.route.path;
        routes.push({ methods, path, type: 'direct', index });
      } else if (layer.name === 'router' && layer.handle && layer.handle.stack) {
        // Router middleware - extract prefix from regexp or use path
        let routerPrefix = '';
        if (layer.regexp) {
          const regexStr = layer.regexp.toString();
          // Try to extract path from regex: /^\/admin\/slideshow/ or /^\/admin\/payment-methods/ etc
          const match = regexStr.match(/^\^\\?\/?(.+?)(?:\\?\/|$)/);
          if (match) {
            routerPrefix = match[1].replace(/\\/g, '');
          }
        }
        // Also check if there's a path property
        if (!routerPrefix && layer.path) {
          routerPrefix = layer.path;
        }
        walkStack(layer.handle.stack, routerPrefix);
      } else if (layer.regexp) {
        // Other middleware with regexp
        const regexStr = layer.regexp.toString();
        routes.push({ methods: 'MIDDLEWARE', path: regexStr, type: layer.name || 'middleware', index });
      }
    });
  }

  if (app._router && app._router.stack) {
    walkStack(app._router.stack);
  }

  // Check for critical routes
  console.log('\n📋 Checking critical POST routes:');
  criticalPaths.forEach(criticalPath => {
    // Try exact match first
    let exactMatch = routes.find(r =>
      r.path === criticalPath && r.methods.includes('POST')
    );

    // If not found, check if router is mounted (router-mounted routes may not appear in direct routes)
    if (!exactMatch) {
      // Check if there's a router mounted at the base path
      const pathParts = criticalPath.split('/');
      const basePath = pathParts.slice(0, -1).join('/'); // e.g., /admin/slideshow
      const routePath = '/' + pathParts[pathParts.length - 1]; // e.g., /add

      // Look for router middleware at base path
      const routerMounted = app._router && app._router.stack.some(layer => {
        if (layer.name === 'router' && layer.regexp) {
          const regexStr = layer.regexp.toString();
          const normalizedBase = basePath.replace(/\//g, '\\/');
          return regexStr.includes(normalizedBase);
        }
        return false;
      });

      if (routerMounted) {
        console.log(`  ✅ ${criticalPath} - ROUTER MOUNTED`);
        console.log(`     → Router mounted at: ${basePath}, route: ${routePath}`);
      } else {
        console.log(`  ❌ ${criticalPath} - NOT FOUND`);
        // Show similar routes
        const similar = routes.filter(r =>
          r.path.includes('/admin') &&
          (r.methods.includes('POST') || r.methods === 'MIDDLEWARE')
        );
        if (similar.length > 0) {
          console.log(`     Similar POST routes found:`);
          similar.slice(0, 5).forEach(r => {
            console.log(`       ${r.methods} ${r.path}`);
          });
        }
      }
    } else {
      console.log(`  ✅ ${criticalPath} - FOUND`);
      console.log(`     → ${exactMatch.methods} ${exactMatch.path}`);
    }
  });

  console.log(`\n📊 Total registered routes/middleware: ${routes.length}`);
  console.log('='.repeat(60));
});

// Graceful shutdown
process.on('SIGTERM', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});
// initial commit
