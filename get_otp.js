const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('data.db');

db.get("SELECT email, verification_code, is_verified FROM users WHERE email = 'testuser@gmail.com'", [], (err, row) => {
    if (err) {
        console.error(err);
    } else {
        console.log(JSON.stringify(row, null, 2));
    }
    db.close();
});
