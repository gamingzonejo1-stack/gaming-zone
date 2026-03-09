const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.all("SELECT is_variation, COUNT(*) as count FROM products GROUP BY is_variation", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Variation stats:", rows);

    db.all("SELECT parent_id, COUNT(*) as count FROM products GROUP BY parent_id", [], (err, rows2) => {
        console.log("Parent stats:", rows2);
        db.close();
    });
});
