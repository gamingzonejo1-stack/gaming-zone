const fs = require('fs');

const filename = 'C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs';
let content = fs.readFileSync(filename, 'utf8');

// Fix <%=typeof to <%= typeof
content = content.replace(/<%=typeof/g, '<%= typeof');

// Fix multiline typeof blocks that might be missing spaces
content = content.replace(/<%=[\s\n]*typeof/g, '<%= typeof');

// Ensure space before %>
content = content.replace(/([^\s])%>/g, '$1 %>');

// Ensure space after <%
content = content.replace(/<%([^\s=])/g, '<% $1');

fs.writeFileSync(filename, content);
console.log('EJS syntax fixed programmatically');
