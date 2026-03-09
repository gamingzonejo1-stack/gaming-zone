const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');

console.log('🔄 Starting Product Variations Migration...');

db.serialize(() => {
    // 1. Backup Products Table
    console.log('📦 Backing up products table...');
    db.run(`CREATE TABLE IF NOT EXISTS products_backup_${Date.now()} AS SELECT * FROM products`, (err) => {
        if (err) {
            console.error('❌ Backup failed:', err);
            return;
        }
        console.log('✅ Backup created.');

        // 2. Add New Columns
        console.log('🛠️  Adding new columns...');
        const columns = [
            'parent_id INTEGER DEFAULT NULL',
            'variation_group_id TEXT DEFAULT NULL',
            'is_variation INTEGER DEFAULT 0'
        ];

        let completed = 0;
        columns.forEach(col => {
            const colName = col.split(' ')[0];
            db.run(`ALTER TABLE products ADD COLUMN ${col}`, (err) => {
                if (err && !err.message.includes('duplicate column')) {
                    console.error(`❌ Failed to add ${colName}:`, err.message);
                } else {
                    console.log(`✅ Column ${colName} ready.`);
                }
                completed++;
                if (completed === columns.length) {
                    startMigration();
                }
            });
        });
    });
});

function startMigration() {
    console.log('🚀 Starting Data Migration...');

    db.all("SELECT * FROM products WHERE parent_id IS NULL AND is_variation = 0", [], (err, products) => {
        if (err) {
            console.error('❌ Failed to fetch products:', err);
            return;
        }

        console.log(`📊 Found ${products.length} products to process.`);

        // Group by Name (Normalized)
        const groups = {};
        products.forEach(p => {
            // Normalize name: Remove "PS4", "PS5", "Xbox", "PC", "Key", "Account" to find base name
            // This is a heuristic. Adjust regex as needed.
            let baseName = p.name
                .replace(/\s*\(?(PS4|PS5|Xbox|PC|Steam|Primary|Secondary|Account|Key)\)?\s*/gi, '')
                .replace(/\s+-\s+.*$/, '') // Remove trailing " - Description"
                .trim();

            if (!groups[baseName]) {
                groups[baseName] = [];
            }
            groups[baseName].push(p);
        });

        console.log(`🧩 Identified ${Object.keys(groups).length} unique product families.`);

        const dbRun = (sql, params) => new Promise((resolve, reject) => {
            db.run(sql, params, function (err) {
                if (err) reject(err);
                else resolve(this);
            });
        });

        const processGroups = async () => {
            for (const [baseName, items] of Object.entries(groups)) {
                // If only 1 item, it becomes a Parent with NO children (Standalone) 
                // OR we can make it a Parent and a Child of itself? 
                // Plan: Make it a Parent. If it has specific platform/type, keep it. 
                // Ideally, we want to create a "Clean Parent" and move the existing items to be Children of that Parent.
                // BUT, to preserve Order History, we should convert one existing item to Parent (if generic) OR create new Parent.

                // SAFE STRATEGY:
                // 1. Create a NEW Parent Product row for the "Base Game".
                // 2. Update all existing items to be Children (`parent_id` = NewParentID, `is_variation` = 1).

                // Parent Data (Take from first item, but strip specific fields)
                const template = items[0];

                try {
                    console.log(`Processing Group: "${baseName}" (${items.length} items)`);

                    // Create Parent
                    const result = await dbRun(`INSERT INTO products (
                        name, name_ar, name_en, 
                        description_ar, description_en, 
                        image_url, 
                        active, 
                        track_stock, 
                        productType, display_order,
                        parent_id, is_variation
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 0)`, [
                        baseName, template.name_ar, template.name_en, // Use template names, maybe clean them too?
                        template.description_ar, template.description_en,
                        template.image_url,
                        1, // Active
                        0, // Parent doesn't track stock directly usually, but can. Let's say 0.
                        template.productType, template.display_order
                    ]);

                    const parentId = result.lastID;

                    // Update Children
                    for (const item of items) {
                        await dbRun(`UPDATE products SET parent_id = ?, is_variation = 1 WHERE id = ?`, [parentId, item.id]);
                    }
                    console.log(`  ✅ Created Parent ID ${parentId} and linked ${items.length} children.`);

                } catch (e) {
                    console.error(`  ❌ Failed to process group ${baseName}:`, e);
                }
            }
            console.log('🏁 Migration Complete.');
        };

        processGroups();
    });
}
