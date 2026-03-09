const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/database.sqlite');

db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Tables in database.sqlite:", rows.map(r => r.name).join(', '));
    db.close();
});
