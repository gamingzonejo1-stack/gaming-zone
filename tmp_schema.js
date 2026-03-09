const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database.sqlite');
db.serialize(() => {
    db.each("SELECT sql FROM sqlite_master WHERE type='table' AND name IN ('discounts', 'promo_codes')", (err, row) => {
        console.log(row.sql);
    });
});
setTimeout(() => { }, 1000);
