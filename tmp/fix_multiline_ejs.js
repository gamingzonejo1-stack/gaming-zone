const fs = require('fs');

const filename = 'views/admin-dashboard.ejs';
let content = fs.readFileSync(filename, 'utf8');

let modified = false;

// Regex to find <%= ... %> tags that contain newlines
const regex = /<%=([\s\S]*?)%>/g;

content = content.replace(regex, (match, inner) => {
    if (inner.includes('\n')) {
        console.log('Found multi-line tag:');
        console.log(match);
        modified = true;
        // replace newlines and multiple spaces with a single space inside the tag
        return '<%=' + inner.replace(/\s+/g, ' ') + '%>';
    }
    return match;
});

// Also check <%- ... %>
const regexUnescaped = /<%-([\s\S]*?)%>/g;
content = content.replace(regexUnescaped, (match, inner) => {
    if (inner.includes('\n')) {
        console.log('Found multi-line unescaped tag:');
        console.log(match);
        modified = true;
        return '<%-' + inner.replace(/\s+/g, ' ') + '%>';
    }
    return match;
});

if (modified) {
    fs.writeFileSync(filename, content);
    console.log('Fixed multi-line tags in ' + filename);
} else {
    console.log('No multi-line tags found.');
}
