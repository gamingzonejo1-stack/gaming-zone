const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');
db.serialize(() => {
    db.run("UPDATE products SET is_hot_deal = 1 WHERE id IN (1, 2, 3)", function (err) {
        if (err) console.error(err);
        else console.log(`Rows updated: ${this.changes}`);
    });
});
db.close();
