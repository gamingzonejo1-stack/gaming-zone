const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('data.db');

db.run("UPDATE users SET is_verified = 1 WHERE email = 'testuser@gmail.com'", [], (err) => {
    if (err) {
        console.error(err);
    } else {
        console.log("Verified testuser@gmail.com");
    }
    db.close();
});
