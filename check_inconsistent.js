const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.all("SELECT id, name_ar, name_en, parent_id, is_variation FROM products WHERE is_variation = 0 AND parent_id != 0 AND parent_id IS NOT NULL", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Inconsistent products (is_variation=0, parent_id!=0):", rows.length);
    console.log(JSON.stringify(rows, null, 2));
    db.close();
});
