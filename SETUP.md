# Mayer Gaming - Complete Setup Guide

## Quick Start

1. **Install Dependencies:**
   ```bash
   npm install
   ```
   This will install:
   - express
   - ejs & express-ejs-layouts
   - express-session
   - bcrypt
   - sqlite3
   - dotenv
   - multer (for file uploads)
   - nodemailer (for emails)

2. **Create `.env` File:**
   - Copy `.env.example` to `.env`
   - On Windows CMD: `copy .env.example .env`
   - On PowerShell: `Copy-Item .env.example .env`
   - On Linux/Mac: `cp .env.example .env`

3. **Configure `.env`:**
   ```env
   PORT=3000
   BASE_URL=http://localhost:3000
   SESSION_SECRET=your-random-secret-here
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-gmail-app-password
   ADMIN_NOTIFY_EMAIL=MayerGamingjo1@gmail.com
   CLIQ_ID=your-cliq-id
   CLIQ_INSTRUCTIONS_AR=يرجى إرسال المبلغ إلى CliQ ID: your-cliq-id
   CLIQ_INSTRUCTIONS_EN=Please send the amount to CliQ ID: your-cliq-id
   ```

4. **Gmail App Password Setup:**
   - Go to https://myaccount.google.com/
   - Security → 2-Step Verification (enable if needed)
   - App passwords → Generate
   - Select "Mail" and device
   - Copy the 16-character password to `SMTP_PASS`

5. **Start Server:**
   ```bash
   npm start
   ```

6. **Access:**
   - Website: http://localhost:3000
   - Admin: http://localhost:3000/admin/login
   - Default Admin: `admin` / `admin123`

## Database

The database (`data.db`) is automatically created on first run with:
- Users table (with verification fields)
- Admin users table (multi-admin system)
- Admin permissions table
- Products table (bilingual)
- Orders table (with checkout fields)
- Discounts table
- Discount uses table
- Tickets table
- Reviews table
- Pages table
- Payment proofs table

## Features Implemented

✅ **Authentication:**
- User registration with email verification (OTP)
- Login (requires verified email)
- Password reset via email
- OTP for sensitive profile changes

✅ **Store Features:**
- Bilingual product listings (Arabic/English)
- Product images
- Checkout page with quantity
- Discount code system
- Payment proof upload (CliQ)
- Order tracking

✅ **Admin Dashboard:**
- Role-based access control
- Orders management (search, filter, status update)
- Products management (add/edit/delete with images)
- Discounts management
- Tickets management
- Pages management (About page)
- Admin users management (superadmin only)
- Dashboard stats

✅ **User Dashboard:**
- Profile management
- My Orders
- Support tickets
- Reviews

✅ **Other:**
- Multi-language toggle (Arabic/English)
- Email notifications
- Product reviews
- Support ticket system
- Editable About page

## Admin Roles

- **superadmin**: Full access
- **manager**: Products, Orders, Discounts, Tickets, Pages
- **orders**: Only orders
- **products**: Only products
- **support**: Only tickets
- **discounts**: Only discounts

## File Structure

```
gaming-zone/
├── server.js              # Main server (all routes)
├── package.json           # Dependencies
├── .env                   # Environment variables (create from .env.example)
├── .env.example           # Template
├── data.db                # SQLite database (auto-created)
├── views/                 # EJS templates
│   ├── layout.ejs
│   ├── index.ejs
│   ├── products.ejs
│   ├── register.ejs
│   ├── login.ejs
│   ├── verify-email.ejs
│   ├── forgot-password.ejs
│   ├── reset-password.ejs
│   ├── checkout.ejs
│   ├── payment.ejs
│   ├── order-success.ejs
│   ├── my-orders.ejs
│   ├── account.ejs
│   ├── support.ejs
│   ├── about.ejs
│   ├── admin-login.ejs
│   └── admin-dashboard.ejs
└── public/                # Static files
    ├── style.css
    ├── app.js
    ├── images/
    │   ├── flag-ar.svg
    │   └── flag-en.svg
    └── uploads/           # Payment proofs (auto-created)
```

## Troubleshooting

### Email Not Sending
- Verify Gmail App Password is correct
- Check 2-Step Verification is enabled
- Ensure SMTP settings are correct

### Database Errors
- Delete `data.db` and restart (will recreate)

### Port Already in Use
- Change `PORT` in `.env`

### Module Not Found
- Run `npm install` again

## Production Checklist

- [ ] Change `SESSION_SECRET` to a strong random string
- [ ] Update `BASE_URL` to your domain
- [ ] Configure production SMTP (or use service like SendGrid)
- [ ] Set up proper file storage (not `/public/uploads`)
- [ ] Enable HTTPS
- [ ] Change default admin password
- [ ] Review and test all features
- [ ] Set up database backups

## Support

For issues or questions, check the main README.md file.

