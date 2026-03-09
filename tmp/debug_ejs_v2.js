const ejs = require('ejs');
const fs = require('fs');

const filename = 'C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs';
const content = fs.readFileSync(filename, 'utf8');

try {
    ejs.compile(content, { filename });
    console.log('EJS compiled successfully');
} catch (err) {
    console.error('EJS Syntax Error:');
    console.error(err.message);
    // Re-run with debug: true to get more info
    try {
        ejs.compile(content, { filename, debug: true, compileDebug: true });
    } catch (err2) {
        // The debug output goes to stdout/stderr automatically sometimes, 
        // but let's try to capture it.
    }
}
