// Quick SMTP Configuration Test
require('dotenv').config();

console.log('\n📧 SMTP Configuration Check\n');
console.log('='.repeat(50));

// Check if variables are set
const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

console.log('SMTP_HOST:', smtpHost || '❌ NOT SET');
console.log('SMTP_PORT:', smtpPort || '❌ NOT SET');
console.log('SMTP_USER:', smtpUser || '❌ NOT SET');
console.log('SMTP_PASS:', smtpPass ? (smtpPass.length + ' characters') : '❌ NOT SET');

console.log('\n' + '='.repeat(50));

// Validation
if (!smtpUser || !smtpPass) {
  console.log('\n❌ ERROR: SMTP_USER or SMTP_PASS is missing in .env file');
  console.log('\n📝 To fix:');
  console.log('   1. Open .env file in project root');
  console.log('   2. Add these lines:');
  console.log('      SMTP_HOST=smtp.gmail.com');
  console.log('      SMTP_PORT=587');
  console.log('      SMTP_USER=your-email@gmail.com');
  console.log('      SMTP_PASS=your-16-char-app-password');
  process.exit(1);
}

// Check if it looks like a regular password vs App Password
if (smtpPass.length < 16) {
  console.log('\n⚠️  WARNING: SMTP_PASS is less than 16 characters');
  console.log('   Gmail App Passwords are exactly 16 characters');
  console.log('   You might be using your regular Gmail password');
  console.log('   Generate App Password: https://myaccount.google.com/apppasswords');
}

if (smtpUser && !smtpUser.includes('@gmail.com')) {
  console.log('\n⚠️  WARNING: SMTP_USER does not look like a Gmail address');
}

// Check if it's likely an App Password (16 chars, alphanumeric)
if (smtpPass.length === 16 && /^[a-zA-Z0-9]+$/.test(smtpPass.replace(/\s/g, ''))) {
  console.log('\n✅ SMTP_PASS looks like a valid App Password (16 characters)');
} else if (smtpPass.length > 20) {
  console.log('\n⚠️  WARNING: SMTP_PASS is longer than 16 characters');
  console.log('   This might be your regular Gmail password');
  console.log('   Gmail App Passwords are exactly 16 characters');
}

console.log('\n' + '='.repeat(50));
console.log('\n📋 Next Steps:');
console.log('   1. Make sure 2-Step Verification is enabled: https://myaccount.google.com/security');
console.log('   2. Generate App Password: https://myaccount.google.com/apppasswords');
console.log('   3. Copy the 16-character password to .env as SMTP_PASS');
console.log('   4. Restart server: npm start');
console.log('\n');

