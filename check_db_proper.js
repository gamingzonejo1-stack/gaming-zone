const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.all("SELECT id, name_ar, name_en, name, parent_id, is_variation FROM products", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Total products:", rows.length);
    const visible = rows.filter(r => (r.parent_id === null || r.parent_id === 0 || r.parent_id === '') && (r.is_variation === 0 || r.is_variation === null || r.is_variation === ''));
    console.log("Visible products:", visible.length);

    // Check those that are NOT visible but might be old products
    const missing = rows.filter(r => !((r.parent_id === null || r.parent_id === 0 || r.parent_id === '') && (r.is_variation === 0 || r.is_variation === null || r.is_variation === '')));
    console.log("Missing products sample (first 20):");
    console.log(JSON.stringify(missing.slice(0, 20), null, 2));

    // Check if some have is_variation = 1 but NO parent_id
    const orphans = rows.filter(r => r.is_variation === 1 && (r.parent_id === null || r.parent_id === 0 || r.parent_id === ''));
    console.log("Orphan variations (is_variation=1, no parent):", orphans.length);

    db.close();
});
