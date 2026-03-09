const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');

db.all("SELECT id, name_en, hot_deal, is_hot_deal, active FROM products WHERE hot_deal = 1 OR is_hot_deal = 1", [], (err, rows) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log("Hot Deals Found:", rows.length);
    console.log(JSON.stringify(rows, null, 2));

    db.all("SELECT count(*) as total FROM products WHERE active = 1 OR active = 'on'", [], (err, count) => {
        console.log("Total Active Products:", count[0].total);
        db.close();
    });
});
