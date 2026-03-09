const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '..', 'views', 'admin-dashboard.ejs');
const content = fs.readFileSync(ejsPath, 'utf8');
const lines = content.split('\n');

// Find all lines containing changeAdminUsername or deleteAdmin with replace
const output = [];
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('changeAdminUsername') || line.includes('deleteAdmin(')) {
        output.push(`LINE ${i + 1}: ${JSON.stringify(line)}`);
        // Show next 2 lines too
        if (lines[i + 1]) output.push(`LINE ${i + 2}: ${JSON.stringify(lines[i + 1])}`);
        if (lines[i + 2]) output.push(`LINE ${i + 3}: ${JSON.stringify(lines[i + 2])}`);
        output.push('---');
    }
}

// Also find all lines with .replace(/'/g
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("replace(/'/g")) {
        output.push(`REPLACE LINE ${i + 1}: ${JSON.stringify(lines[i])}`);
        if (lines[i + 1]) output.push(`REPLACE LINE ${i + 2}: ${JSON.stringify(lines[i + 1])}`);
        output.push('---');
    }
}

// Also find all lines with unterminated strings ending with "
for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trimEnd();
    if (trimmed.endsWith('"') && lines[i].includes("replace")) {
        output.push(`ENDS_WITH_QUOTE LINE ${i + 1}: ${JSON.stringify(lines[i])}`);
        if (lines[i + 1]) output.push(`NEXT LINE ${i + 2}: ${JSON.stringify(lines[i + 1])}`);
        output.push('---');
    }
}

fs.writeFileSync(path.join(__dirname, 'diagnose_output.txt'), output.join('\n'));
console.log('Done. Output in tmp/diagnose_output.txt');
