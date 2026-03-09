const fs = require('fs');
const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('data.db');
db.all('SELECT * FROM admin_users', [], (err, u) => {
    db.all('SELECT * FROM admin_permissions', [], (err, p) => {
        fs.writeFileSync('db_out.json', JSON.stringify({ users: u, permissions: p }, null, 2));
        db.close();
    });
});
