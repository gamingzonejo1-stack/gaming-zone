const fs = require('fs');
const p = 'views/admin-dashboard.ejs';
let c = fs.readFileSync(p, 'utf8');
c = c.replace(/'Admin Users'/g, "'Staff Management'");
c = c.replace(/'Users Management'/g, "'Customer Management'");
c = c.replace(/'Products Management'/g, "'Product Management'");
fs.writeFileSync(p, c);
console.log('Labels updated');
