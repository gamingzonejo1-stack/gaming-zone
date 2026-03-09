const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('data.db');

db.run("INSERT INTO newsletter_campaigns (subject_ar, subject_en, content_ar, content_en, status) VALUES ('test', 'test', 'test', 'test', 'Sending')", function (err) {
    if (err) console.error('DB ERROR:', err);
    else console.log('Success, ID:', this.lastID);
});
