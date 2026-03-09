const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');

// Check products with the filter used in the admin view
db.all("SELECT id, name_ar, name_en, parent_id, is_variation, active FROM products WHERE (parent_id IS NULL OR parent_id = 0) AND (is_variation = 0 OR is_variation IS NULL) LIMIT 10", [], (err, rows) => {
    if (err) { console.error('ERROR:', err); }
    else {
        console.log(`Products matching admin filter: ${rows.length}`);
        rows.forEach(r => console.log(`  #${r.id}: ${r.name_en} | parent_id=${r.parent_id} | is_variation=${r.is_variation} | active=${r.active}`));
    }

    // Also check total products
    db.get("SELECT COUNT(*) as total FROM products", [], (err, row) => {
        console.log(`\nTotal products in DB: ${row ? row.total : 0}`);
    });

    // Check what parent_id values exist
    db.all("SELECT DISTINCT parent_id, is_variation, COUNT(*) as cnt FROM products GROUP BY parent_id, is_variation", [], (err, rows) => {
        console.log('\nProduct distribution by parent_id/is_variation:');
        if (rows) rows.forEach(r => console.log(`  parent_id=${r.parent_id}, is_variation=${r.is_variation}: ${r.cnt} products`));
        db.close();
    });
});
