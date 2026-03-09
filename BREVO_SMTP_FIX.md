# Brevo SMTP Connection Fix

## Issue Fixed

The "Connection closed" error has been addressed with improved configuration and error handling.

## Changes Made

### 1. Enhanced TLS Configuration
- Added explicit TLS options for Brevo compatibility
- Set `rejectUnauthorized: false` for network compatibility
- Added connection, greeting, and socket timeouts (10 seconds each)

### 2. Improved Error Handling
- Better error messages for "Connection closed" errors
- Specific guidance for authentication vs connection issues
- Non-blocking verification (app starts even if verification fails)

### 3. Retry Logic
- Transporter is kept even if verification fails (allows retry on first send)
- Email attempts will be made on actual send, not just verification

## Common "Connection Closed" Causes

### 1. Wrong Credentials Format
**Problem**: Using API key instead of SMTP key
- ❌ API key: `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`
- ✅ SMTP key: Different key from Brevo dashboard

**Solution**:
1. Go to https://app.brevo.com/settings/keys/api
2. Find "SMTP" section (not "API Keys")
3. Copy the SMTP key (different from API key)
4. Use it as `SMTP_PASS` in `.env`

### 2. Wrong Login Format
**Problem**: Using wrong format for `SMTP_USER`
- ✅ Correct: Your Brevo account email (e.g., `your-email@domain.com`)
- ❌ Wrong: `9dff21001@smtp-brevo.com` (this is a server address, not login)

**Solution**:
- `SMTP_USER` should be your Brevo account login email
- Not the SMTP server address

### 3. Sender Email Not Verified
**Problem**: Sender email in `SMTP_FROM` not verified in Brevo

**Solution**:
1. Go to https://app.brevo.com/settings/senders
2. Verify the email address you're using in `SMTP_FROM`
3. Check email inbox and click verification link

### 4. Account Issues
**Problem**: Brevo account suspended or inactive

**Solution**:
- Check Brevo dashboard for account status
- Ensure account is active and not suspended
- Check if you've exceeded sending limits

## Correct .env Configuration

```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=your-brevo-account-email@domain.com
SMTP_PASS=your-smtp-key-from-brevo-dashboard
SMTP_FROM="Mayer Gaming <MayerGamingjo1@gmail.com>"
ADMIN_NOTIFY_EMAIL=MayerGamingjo1@gmail.com
```

**Important Notes**:
- `SMTP_USER`: Your Brevo account email (the one you use to login)
- `SMTP_PASS`: SMTP key from Brevo dashboard (NOT API key)
- `SMTP_FROM`: Email must be verified in Brevo Senders section

## Testing

1. **Start server**: `npm start`
2. **Check console**:
   - ✅ `Brevo SMTP connection verified successfully` = Working
   - ⚠️ `Email disabled: Connection closed` = Check credentials
3. **Test email**: Try registering a new account
   - Check console for email send status
   - Check recipient inbox

## Troubleshooting Steps

1. **Verify SMTP Key**:
   - Go to https://app.brevo.com/settings/keys/api
   - Find "SMTP" section
   - Copy the SMTP key (starts differently than API key)

2. **Verify Login Email**:
   - Use the email you use to login to Brevo
   - Not the SMTP server address

3. **Verify Sender Email**:
   - Go to https://app.brevo.com/settings/senders
   - Verify the email in `SMTP_FROM`
   - Check inbox for verification email

4. **Check Account Status**:
   - Ensure Brevo account is active
   - Check for any account restrictions

5. **Test Connection**:
   - Restart server after updating `.env`
   - Check console for verification status
   - Try sending a test email

## Still Not Working?

If connection still fails after fixing credentials:

1. **Check Firewall/Antivirus**: May be blocking SMTP port 587
2. **Try Port 465**: Change `SMTP_PORT=465` and `secure: true` in code
3. **Contact Brevo Support**: https://help.brevo.com/

---

**Note**: The app will continue running even if email fails. All actions are saved in the database and emails will be sent once SMTP is configured correctly.

