const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database.sqlite');
db.serialize(() => {
    db.run("ALTER TABLE discounts ADD COLUMN product_id INTEGER", (err) => {
        if (err && !err.message.includes('duplicate column')) console.log(err);
        else console.log('added product_id to discounts');
    });
});
setTimeout(() => db.close(), 1000);
