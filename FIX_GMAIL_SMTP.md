# Fix Gmail SMTP Authentication Error

## Error Message
```
❌ SMTP connection failed: Invalid login: 535-5.7.8 Username and Password not accepted
```

## Quick Fix (5 Minutes)

### Step 1: Enable 2-Step Verification (REQUIRED)
1. Go to: https://myaccount.google.com/security
2. Under "Signing in to Google", click **2-Step Verification**
3. Follow the steps to enable it (you'll need your phone)
4. ⚠️ **You CANNOT create App Passwords without this!**

### Step 2: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
2. You may need to sign in again
3. Select:
   - **App**: Mail
   - **Device**: Other (Custom name)
   - **Name**: Mayer Gaming
4. Click **Generate**
5. Copy the 16-character password (looks like: `abcd efgh ijkl mnop`)
   - ⚠️ **You can only see this ONCE!** Copy it immediately

### Step 3: Update .env File
Open your `.env` file and update:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-actual-email@gmail.com
SMTP_PASS=abcdefghijklmnop
```

**Important:**
- Replace `your-actual-email@gmail.com` with your Gmail address
- Replace `abcdefghijklmnop` with the 16-character App Password (remove spaces)
- **DO NOT** use your regular Gmail password!

### Step 4: Restart Server
1. Stop the server (press `Ctrl+C` in terminal)
2. Start it again: `npm start`
3. You should see: `✅ SMTP connection verified successfully`

## Common Mistakes

❌ **Using regular Gmail password**  
✅ **Use App Password (16 characters)**

❌ **2-Step Verification not enabled**  
✅ **Enable 2-Step Verification first**

❌ **Copying password with extra spaces**  
✅ **Remove spaces: `abcdefghijklmnop`**

❌ **Using old/expired App Password**  
✅ **Generate a fresh one**

## Still Not Working?

1. **Check .env file exists** in the project root
2. **Check no extra spaces** in SMTP_PASS
3. **Check SMTP_USER** matches your Gmail exactly
4. **Try generating a new App Password** (delete old one first)
5. **Make sure 2-Step Verification is actually enabled** (check Google Account settings)

## Test It

After fixing, try:
1. Register a new account
2. Check your email inbox
3. Check spam folder too

If you see the email, it's working! ✅

