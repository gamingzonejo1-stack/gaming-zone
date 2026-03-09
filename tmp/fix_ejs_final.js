const fs = require('fs');

const filename = 'C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs';
let content = fs.readFileSync(filename, 'utf8');

// Fix <% = to <%= 
content = content.replace(/<% =/g, '<%=');

// Ensure space after <%=, <%- , <%
content = content.replace(/<%(=|-|#)?([^\s])/g, (match, p1, p2) => {
    if (p1) {
        return `<%${p1} ${p2}`;
    } else {
        return `<% ${p2}`;
    }
});

// Clean up double spaces we might have introduced
content = content.replace(/<%(=|-|#)?\s\s+/g, (match, p1) => {
    return `<%${p1 || ''} `;
});

fs.writeFileSync(filename, content);
console.log('EJS syntax fixed: Consolidated orphaned equals signs');
