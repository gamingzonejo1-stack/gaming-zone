const fs = require('fs');
const path = 'views/admin-dashboard.ejs';
let content = fs.readFileSync(path, 'utf8');
const lines = content.split(/\r?\n/);
let fixed = false;

for (let i = 0; i < lines.length; i++) {
    // Join split replace() calls in onclick handlers
    if (lines[i].includes(".replace(/'/g, \"")) {
        const afterReplace = lines[i].substring(lines[i].indexOf(".replace(/'/g, \"") + 16);
        const quoteCount = (afterReplace.match(/"/g) || []).length;
        // If we have an EVEN number of quotes AFTER the opening quote of .replace(..., "
        // it means the opening quote is UNCLOSED on this line.
        if (quoteCount % 2 === 0) {
            if (lines[i + 1] && lines[i + 1].trim().startsWith("\\\\'\"")) {
                console.log('Joining split replace() at line ' + (i + 1));
                lines[i] = lines[i] + lines[i + 1].trim();
                lines.splice(i + 1, 1);
                fixed = true;
                i--; // Check the same line again
                continue;
            }
        }
    }
    // Join 'Out of Stock' split
    if (lines[i].includes("'Out of") && !lines[i].includes("'Out of Stock'")) {
        if (lines[i + 1] && lines[i + 1].includes("Stock'")) {
            console.log('Joining split Out of Stock at line ' + (i + 1));
            lines[i] = lines[i] + " " + lines[i + 1].trim();
            lines.splice(i + 1, 1);
            fixed = true;
            i--;
            continue;
        }
    }
}

if (fixed) {
    fs.writeFileSync(path, lines.join('\n'));
    console.log('Successfully fixed admin-dashboard.ejs');
} else {
    console.log('No split lines found to fix.');
}
