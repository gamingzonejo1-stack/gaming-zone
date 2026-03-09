const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const db = new sqlite3.Database('./data.db');

bcrypt.hash('admin123', 10, (err, hash) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    db.run("UPDATE admin_users SET password_hash = ? WHERE username = 'admin'", [hash], (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log('Admin password reset successfully');
        }
        db.close();
    });
});
