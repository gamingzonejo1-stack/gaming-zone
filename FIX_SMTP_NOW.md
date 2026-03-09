# 🔧 Fix SMTP Error - Step by Step

## ❌ Current Problem
- Your `.env` has a **22-character password** (regular Gmail password)
- Gmail App Passwords are **exactly 16 characters**
- `SMTP_USER` is still set to placeholder `your-email@gmail.com`

## ✅ Fix Steps (5 minutes)

### Step 1: Enable 2-Step Verification
1. Go to: **https://myaccount.google.com/security**
2. Find **"2-Step Verification"** under "Signing in to Google"
3. Click it and **enable it** (you'll need your phone)
4. ⚠️ **You CANNOT create App Passwords without this!**

### Step 2: Generate App Password
1. Go to: **https://myaccount.google.com/apppasswords**
   - (You may need to sign in again)
2. Select:
   - **App**: `Mail`
   - **Device**: `Other (Custom name)`
   - **Name**: `Mayer Gaming`
3. Click **Generate**
4. You'll see a **16-character password** like: `abcd efgh ijkl mnop`
5. **Copy it immediately** (you can only see it once!)

### Step 3: Update .env File
1. Open `.env` file in your project root (same folder as `server.js`)
2. Find these lines:
   ```env
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-22-character-password-here
   ```
3. Replace with:
   ```env
   SMTP_USER=your-actual-email@gmail.com
   SMTP_PASS=abcdefghijklmnop
   ```
   - Replace `your-actual-email@gmail.com` with **your real Gmail address**
   - Replace `abcdefghijklmnop` with the **16-character App Password** (remove spaces)

### Step 4: Verify Configuration
Run this command to check:
```bash
node test-smtp-config.js
```

You should see:
- ✅ SMTP_PASS looks like a valid App Password (16 characters)
- No warnings about password length

### Step 5: Restart Server
1. Stop the server (press `Ctrl+C`)
2. Start it again:
   ```bash
   npm start
   ```
3. You should see: **✅ SMTP connection verified successfully**

## 📝 Example .env File

```env
PORT=3000
BASE_URL=http://localhost:3000
SESSION_SECRET=your-secret-here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=john.doe@gmail.com
SMTP_PASS=abcd efgh ijkl mnop
ADMIN_NOTIFY_EMAIL=MayerGamingjo1@gmail.com
```

**Important:**
- No quotes around values
- No spaces around `=`
- Remove spaces from App Password: `abcdefghijklmnop` (not `abcd efgh ijkl mnop`)

## ❌ Common Mistakes

1. **Using regular Gmail password** (22+ characters)
   - ✅ Use App Password (exactly 16 characters)

2. **2-Step Verification not enabled**
   - ✅ Enable it first at https://myaccount.google.com/security

3. **Using placeholder email**
   - ✅ Use your actual Gmail address

4. **Not restarting server**
   - ✅ Always restart after changing .env

## 🧪 Test It Works

After fixing, try registering a new account. You should receive an email!

