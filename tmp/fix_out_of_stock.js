const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '..', 'views', 'admin-dashboard.ejs');
let lines = fs.readFileSync(ejsPath, 'utf8').split('\n');

let fixCount = 0;
const newLines = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\r$/, '');
    const trimmed = line.trimEnd();

    // Find lines ending with an opening quote then a partial string like 'Out of
    // Pattern: a line that ends with an unterminated string within EJS tags
    // Specifically: 'Out of  at end of line, next line has  Stock' %>
    if (trimmed.endsWith("'Out of") || trimmed.endsWith("'out of")) {
        if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].replace(/\r$/, '');
            const nextTrimmed = nextLine.trimStart();
            // Combine them
            const combined = trimmed + ' ' + nextTrimmed;
            newLines.push(combined);
            i++; // skip the next line
            fixCount++;
            console.log(`Fixed line ${i}: merged split 'Out of Stock' string`);
        } else {
            newLines.push(lines[i]);
        }
    } else {
        newLines.push(lines[i]);
    }
}

fs.writeFileSync(ejsPath, newLines.join('\n'));
console.log(`Done! Fixed ${fixCount} split 'Out of Stock' strings.`);
