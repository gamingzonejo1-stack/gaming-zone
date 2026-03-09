# Fix Email Not Sending Issue

## Problem Found
Gmail is rejecting your SMTP credentials with error:
```
Invalid login: 535-5.7.8 Username and Password not accepted
```

## Solution: Use Gmail App Password

You **MUST** use a Gmail App Password, NOT your regular Gmail password.

### Step-by-Step Fix:

1. **Go to Google Account Settings:**
   - Visit: https://myaccount.google.com/
   - Click **Security** (left sidebar)

2. **Enable 2-Step Verification (REQUIRED):**
   - Under "Signing in to Google"
   - Click **2-Step Verification**
   - Follow the steps to enable it
   - ⚠️ **You CANNOT create App Passwords without 2-Step Verification**

3. **Generate App Password:**
   - Go back to **Security** page
   - Under "Signing in to Google"
   - Click **App passwords**
   - You may need to sign in again
   - Select:
     - **App**: Mail
     - **Device**: Other (Custom name)
     - **Name**: Mayer Gaming
   - Click **Generate**

4. **Copy the 16-Character Password:**
   - You'll see a 16-character password like: `abcd efgh ijkl mnop`
   - Copy it (remove spaces or keep them, both work)
   - ⚠️ **You can only see this password ONCE!**

5. **Update .env File:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=abcdefghijklmnop
   ```
   - Replace `your-email@gmail.com` with your actual Gmail
   - Replace `abcdefghijklmnop` with the 16-character App Password

6. **Restart Server:**
   ```bash
   # Stop server (Ctrl+C)
   npm start
   ```

7. **Test Again:**
   - Try registering a new account
   - Check your email inbox
   - Check spam folder too

## Common Mistakes:

❌ **Using regular Gmail password** → Won't work, must use App Password
❌ **2-Step Verification not enabled** → Can't create App Password
❌ **Copying password with extra spaces** → Should be exactly 16 characters
❌ **Using old App Password** → Generate a new one

## Verify It Works:

After updating .env and restarting, you should see in console:
```
Email sent successfully to user@example.com
```

If you see:
```
Email transporter not configured. Email not sent.
```
→ Check that SMTP_USER and SMTP_PASS are set in .env

If you see:
```
Error sending email: [error message]
```
→ Check the error message and fix accordingly

## Still Not Working?

1. **Check .env file location:**
   - Must be in project root (same folder as server.js)
   - File name must be exactly `.env` (not `.env.txt`)

2. **Check .env format:**
   - No quotes around values
   - No spaces around `=`
   - Each variable on its own line

3. **Check Gmail account:**
   - Make sure you're using the same email for SMTP_USER
   - Check if account is locked or restricted

4. **Check firewall/network:**
   - Port 587 must be open
   - Some networks block SMTP

## Quick Test:

Run this to test email config:
```bash
node -e "require('dotenv').config(); console.log('SMTP_USER:', process.env.SMTP_USER ? 'SET' : 'NOT SET'); console.log('SMTP_PASS:', process.env.SMTP_PASS ? 'SET' : 'NOT SET');"
```

