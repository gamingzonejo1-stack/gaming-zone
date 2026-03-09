const fs = require('fs');

const filename = 'C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs';
let content = fs.readFileSync(filename, 'utf8');

// Use a very specific replacement that handles the exact patterns I saw
// Patterns to fix: 
// <% =  => <%=
// <% -  => <%-
// <% #  => <%#

console.log('Original line 496:', content.split('\n')[495]);

// First, fix the whitespaced versions
content = content.replace(/<%\s+=/g, '<%=');
content = content.replace(/<%\s+-/g, '<%-');
content = content.replace(/<%\s+#/g, '<%#');

// Second, fix missing spaces after the tag if needed
content = content.replace(/<%(=|-|#)([^\s])/g, '<%$1 $2');

// Third, ensure space before %>
content = content.replace(/([^\s])%>/g, '$1 %>');

console.log('Fixed line 496:', content.split('\n')[495]);

fs.writeFileSync(filename, content);
console.log('EJS syntax systematically fixed');
