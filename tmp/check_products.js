const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');
db.all("SELECT id, name, name_en, name_ar, hot_deal, is_hot_deal, active, parent_id FROM products WHERE parent_id IS NULL LIMIT 10", [], (err, rows) => {
    if (err) console.error(err);
    else {
        rows.forEach(r => console.log(JSON.stringify(r)));
        console.log(`Total parent products: ${rows.length}`);
    }
    db.close();
});
