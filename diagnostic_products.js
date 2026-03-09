const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const db = new sqlite3.Database('./data.db');

db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    fs.writeFileSync('products_full_dump.json', JSON.stringify(rows, null, 2));
    console.log(`Dumped ${rows.length} products to products_full_dump.json`);
    db.close();
});
