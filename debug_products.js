const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.all("SELECT id, name_ar, name_en, parent_id, is_variation, active FROM products", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Total products in data.db:", rows.length);
    rows.forEach(r => {
        console.log(`ID: ${r.id}, Name: ${r.name_en || r.name_ar}, Parent: ${r.parent_id}, IsVar: ${r.is_variation}, Active: ${r.active}`);
    });
    db.close();
});
