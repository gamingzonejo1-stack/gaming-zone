const fs = require('fs');
const filePath = 'views/admin-dashboard.ejs';
let lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
const targetIndex = 3584 - 1; // Line 3584 is index 3583
if (lines[targetIndex].includes('else') && lines[targetIndex + 1].includes('{')) {
    lines[targetIndex] = '<% } } else { %>';
    lines[targetIndex + 1] = '';
    lines[targetIndex + 2] = '';
    fs.writeFileSync(filePath, lines.join('\n'));
    console.log('Fixed syntax error at line ' + (targetIndex + 1));
} else {
    console.log('Target line does not match. Actual content at index ' + targetIndex + ': ' + lines[targetIndex]);
}
