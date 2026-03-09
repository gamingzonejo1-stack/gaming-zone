const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.get("SELECT * FROM products WHERE id = 20", [], (err, row) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Product 20 details:", JSON.stringify(row, null, 2));
    db.close();
});
