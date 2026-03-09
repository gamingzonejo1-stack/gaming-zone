const fs = require('fs');
const path = require('path');

const sourceFile = 'c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard-temp.ejs';
const targetDir = 'c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin/views';

if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

const content = fs.readFileSync(sourceFile, 'utf8');

// Use regex to find all <script> tags and extract them
const scriptMatch = content.match(/<script>([\s\S]*?)<\/script>/g);
const scripts = scriptMatch ? scriptMatch[scriptMatch.length - 1] : ''; // Get the last one which is usually the big one

if (scripts) {
    fs.writeFileSync(path.join(targetDir, 'scripts.ejs'), scripts);
    console.log('Extracted scripts.ejs');
}

// Function to extract a view block
function extractView(viewName, regex) {
    const match = content.match(regex);
    if (match) {
        fs.writeFileSync(path.join(targetDir, `${viewName}.ejs`), match[1]);
        console.log(`Extracted ${viewName}.ejs`);
    } else {
        console.log(`Could not find view ${viewName}`);
    }
}

// Extraction regex patterns
// These patterns are based on <% if (typeof view !=='undefined' && view==='NAME' ) { %> ... <% } %>
extractView('products', /<% if \(typeof view !=='undefined' && view==='products' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('orders', /<% if \(typeof view !=='undefined' && view==='orders' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('payment-methods', /view==='payment-methods' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('slideshow', /view==='slideshow' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('discounts', /view==='discounts' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('promo-codes', /view==='promo-codes' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('tickets', /view==='tickets' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('email-requests', /view==='email-requests' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('pages', /view==='pages' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('policies', /view==='policies' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('faqs', /view==='faqs' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('admin-users', /view==='admin-users' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('users', /view==='users' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);
extractView('settings', /view==='settings' \) { %>([\s\S]*?)(?=(<% } else if|<\/% if))/);

console.log('Extraction complete.');
