const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('c:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/data.db');

db.all("SELECT * FROM site_settings", [], (err, rows) => {
    console.log("Site Settings count:", rows?.length || 0);
    db.all("SELECT * FROM notification_logs LIMIT 5", [], (err, rows2) => {
        console.log("Notification Logs count:", rows2?.length || 0);
        db.close();
    });
});
