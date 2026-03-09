const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');
db.all('SELECT id, name, active, parent_id FROM products', [], (err, rows) => {
    if (err) { console.error(err); return; }
    rows.forEach(x => console.log(`id=${x.id} name=${x.name} active=${x.active} parent_id=${x.parent_id}`));
    console.log('Total:', rows.length);
    db.close();
});
