const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.all("SELECT * FROM products WHERE parent_id = 20", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Products with parent_id 20:", rows.length);
    console.log(JSON.stringify(rows, null, 2));
    db.close();
});
