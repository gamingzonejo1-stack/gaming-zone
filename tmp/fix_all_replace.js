const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '..', 'views', 'admin-dashboard.ejs');
let lines = fs.readFileSync(ejsPath, 'utf8').split('\n');

let fixCount = 0;
const newLines = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Check if line ends with: .replace(/'/g, "  (the broken pattern)
    const trimmed = line.replace(/\r$/, '');
    if (trimmed.endsWith('"') && line.includes("replace(/'/g,")) {
        // This line has the broken .replace(/'/g, " at the end
        // The next line has: \\'") or \\\\'\") which is the continuation
        if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].replace(/\r$/, '');
            // The next line starts with whitespace and then \\' or \\\\' 
            const nextTrimmed = nextLine.trimStart();
            // Combine: replace the trailing " with \\'" and append the rest from next line
            // Current ends with: .replace(/'/g, "
            // Next starts with: \\\\'") %>')  or similar
            const combined = trimmed + nextTrimmed;
            newLines.push(combined);
            i++; // skip the next line since we merged it
            fixCount++;
            console.log(`Fixed line ${i}: merged split .replace() string`);
        } else {
            newLines.push(line);
        }
    } else {
        newLines.push(line);
    }
}

fs.writeFileSync(ejsPath, newLines.join('\n'));
console.log(`Done! Fixed ${fixCount} broken .replace() strings.`);
