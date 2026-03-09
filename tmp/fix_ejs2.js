const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '../views/admin-dashboard.ejs');
let lines = fs.readFileSync(ejsPath, 'utf8').split('\n');

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('changeAdminUsername') && lines[i].includes('replace(/\'/g, "')) {
        // Strip trailing spaces and \r
        lines[i] = lines[i].replace(/\r$/, '');
        // We know the broken part is `replace(/'/g, "` at the end
        lines[i] = lines[i].replace(/replace\(\/'\/g,\s*"$/, 'replace(/\'/g, "\\\\\'")');

        // Remove the next line which has `\\'")`
        if (lines[i + 1] && lines[i + 1].includes("\\\\'\")")) {
            lines[i + 1] = lines[i + 1].replace(/^\s*\\\\'"\)\s*%>'\)"/, "%>')\"");
            // Wait, if it's `\\'") %>')" class="btn-change-username"`, we can just replace the whole broken prefix
            lines[i + 1] = lines[i + 1].replace(/^\s*\\\\'"\)\s*/, '');
            // Then append to current line
            lines[i] += lines[i + 1];
            // Clear the next line
            lines[i + 1] = '';
        }
    }
}

fs.writeFileSync(ejsPath, lines.join('\n'));
console.log('Fixed line 1871!');
