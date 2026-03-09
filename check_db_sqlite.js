const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/database.sqlite');

db.all("SELECT id, name_ar, name_en, name, parent_id, is_variation FROM products", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Total products in database.sqlite:", rows.length);
    const visible = rows.filter(r => (r.parent_id === null || r.parent_id === 0 || r.parent_id === '') && (r.is_variation === 0 || r.is_variation === null || r.is_variation === ''));
    console.log("Visible products in database.sqlite:", visible.length);
    db.close();
});
