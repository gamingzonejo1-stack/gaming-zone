const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/database.db');

db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, tables) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Tables in database.db:", tables);
    if (tables.some(t => t.name === 'products')) {
        db.all("SELECT count(*) as count FROM products", [], (err, rows) => {
            console.log("Products count in database.db:", rows[0].count);
            db.close();
        });
    } else {
        db.close();
    }
});
