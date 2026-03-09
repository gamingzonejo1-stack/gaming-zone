const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '../views/admin-dashboard.ejs');
let content = fs.readFileSync(ejsPath, 'utf8');

// The file has instances like:
// replace(/'/g, "
// \\'")
// We need to find `.replace(/'/g, "` followed by optional whitespace/newlines and then `\\'")`

const regex = /\.replace\(\/'\/g,\s*"[\s\S]*?\\\\'"\)/g;
content = content.replace(regex, `.replace(/'/g, "\\\\'")`);

fs.writeFileSync(ejsPath, content);
console.log('Fixed all global regex replace strings!');
