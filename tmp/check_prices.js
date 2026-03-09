const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');
db.all("SELECT id, name, active, parent_id, price_jd, on_sale, sale_price_jd FROM products WHERE parent_id IS NULL", [], (err, rows) => {
    if (err) { console.error(err); return; }
    rows.forEach(x => console.log(JSON.stringify(x)));
    db.close();
});
