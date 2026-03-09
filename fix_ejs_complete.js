const fs = require('fs');
const path = 'views/admin-dashboard.ejs';
let content = fs.readFileSync(path, 'utf8');

// The strategy:
// 1. Identify all EJS tags <% ... %> and <%= ... %>
// 2. For each tag, if it contains a split string literal, join it.

content = content.replace(/(<%[=]?)([\s\S]*?)(%>)/g, (match, start, inner, end) => {
    // If the inner content has a split string literal
    // (e.g., 'foo\nbar' instead of 'foobar')
    // We can't just remove all newlines because it might be valid multiline JS (like if/else)
    // BUT we should join anything that looks like an unclosed string.

    let lines = inner.split(/\r?\n/);
    let fixedInner = [];
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        // Check for unclosed single quote
        let singleQuotes = (line.match(/'/g) || []).length;
        // Check for unclosed double quote
        let doubleQuotes = (line.match(/"/g) || []).length;

        // This is a bit naive but if a line ends with an odd number of quotes, 
        // it's likely split.
        if (singleQuotes % 2 === 1 || doubleQuotes % 2 === 1) {
            if (lines[i + 1]) {
                console.log('Joining split string in EJS tag...');
                line = line + lines[i + 1].trim();
                lines.splice(i + 1, 1);
                i--; // Check the joined line again
            }
        }
        fixedInner.push(line);
    }
    return start + lines.join('\n') + end;
});

// Also fix the specific replace() call pattern if it still exists
content = content.replace(/\.replace\(\/'\/g, "\s*\n\s*\\\\'"\)/g, '.replace(/\'/g, "\\\\\'")');

fs.writeFileSync(path, content);
console.log('Successfully applied complete fix to admin-dashboard.ejs');
