// Test Email Connection Script
require('dotenv').config();
const nodemailer = require('nodemailer');

console.log('\n📧 Testing Email Connection\n');
console.log('='.repeat(50));

const smtpPort = parseInt(process.env.SMTP_PORT) || 587;
const isSecure = smtpPort === 465;

const transporterConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: smtpPort,
  secure: isSecure,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
};

if (!isSecure && smtpPort === 587) {
  transporterConfig.requireTLS = true;
}

console.log('Configuration:');
console.log('  Host:', transporterConfig.host);
console.log('  Port:', transporterConfig.port);
console.log('  Secure:', transporterConfig.secure);
console.log('  User:', process.env.SMTP_USER);
console.log('  Pass:', process.env.SMTP_PASS ? (process.env.SMTP_PASS.length + ' characters') : 'NOT SET');
console.log('\n' + '='.repeat(50));
console.log('\nTesting connection...\n');

const transporter = nodemailer.createTransport(transporterConfig);

transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Connection FAILED:', error.message);
    console.error('\nError Code:', error.code);
    
    if (error.message.includes('535') || error.message.includes('BadCredentials')) {
      console.error('\n🔧 SOLUTION:');
      console.error('   1. Go to: https://myaccount.google.com/apppasswords');
      console.error('   2. Make sure 2-Step Verification is ENABLED');
      console.error('   3. Generate a NEW App Password');
      console.error('   4. Update .env with the new password');
      console.error('   5. Restart the server');
    } else if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      console.error('\n🔧 SOLUTION:');
      console.error('   - Check your internet connection');
      console.error('   - Try changing SMTP_PORT to 587 if using 465');
      console.error('   - Some networks/firewalls block SMTP ports');
    }
    process.exit(1);
  } else {
    console.log('✅ Connection SUCCESSFUL!');
    console.log('\nEmail configuration is working correctly.');
    console.log('You can now send emails from your application.');
    process.exit(0);
  }
});

