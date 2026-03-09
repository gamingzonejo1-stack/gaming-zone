const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '../views/admin-dashboard.ejs');
let content = fs.readFileSync(ejsPath, 'utf8');

// Regex to capture: .replace(/'/g, "  ... \n ... \\'")
const regex = /\.replace\(\/'\/g,\s*"[\s\S]*?\\\\'"\s*\)/g;
content = content.replace(regex, `.replace(/'/g, "\\\\'")`);

fs.writeFileSync(ejsPath, content);
console.log('Fixed EJS file');
