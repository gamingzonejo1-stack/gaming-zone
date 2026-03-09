const fs = require('fs');

const filename = 'C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs';
let content = fs.readFileSync(filename, 'utf8');

// Aggressively fix <% = or <% [tab] = or <% [newline] = to <%= 
content = content.replace(/<%[\s\t\n]*=/g, '<%=');
content = content.replace(/<%[\s\t\n]*-/g, '<%-');
content = content.replace(/<%[\s\t\n]*#/g, '<%#');

// Once consolidated, ensure EXACTLY ONE space after <%=, <%- , <% if not followed by another space
content = content.replace(/<%(=|-|#)?([^\s])/g, (match, p1, p2) => {
    return `<%${p1 || ''} ${p2}`;
});

// Clean up any double spaces we might have introduced after the tag
content = content.replace(/<%(=|-|#)?\s\s+/g, (match, p1) => {
    return `<%${p1 || ''} `;
});

// Ensure space before %> if not there
content = content.replace(/([^\s])%>/g, '$1 %>');
// Clean up double spaces before %>
content = content.replace(/\s\s+%>+/g, ' %>');

fs.writeFileSync(filename, content);
console.log('EJS syntax aggressively normalized');
