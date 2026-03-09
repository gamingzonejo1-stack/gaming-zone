const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('data.db');

db.run("UPDATE topup_payment_methods SET requires_proof = 0 WHERE id = 3", [], (err) => {
    if (err) {
        console.error(err);
    } else {
        console.log("Updated method 3 to requires_proof = 0");
    }
    db.close();
});
