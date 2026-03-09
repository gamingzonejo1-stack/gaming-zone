const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');
db.all("SELECT id, name, active, parent_id, platform, type, price_jd, display_order FROM products WHERE parent_id IS NULL", [], (err, rows) => {
    if (err) { console.error(err); return; }
    rows.forEach(x => console.log(JSON.stringify(x)));
    console.log('Parent products:', rows.length);
    db.close();
});
