const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');

db.all("SELECT id, username, email, role, is_active FROM admin_users", [], (err, rows) => {
    if (err) {
        console.error(err);
    } else {
        console.log(JSON.stringify(rows, null, 2));
    }
    db.close();
});
