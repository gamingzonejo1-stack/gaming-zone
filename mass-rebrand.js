const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stats = fs.statSync(filePath);
        if (stats.isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') {
                replaceInDir(filePath);
            }
        } else if (file.endsWith('.js') || file.endsWith('.ejs') || file.endsWith('.css') || file.endsWith('.html') || file.endsWith('.json') || file.endsWith('.md')) {
            let content = fs.readFileSync(filePath, 'utf8');
            let original = content;
            content = content.replace(/Mayer Gaming/gi, 'Mayer Gaming');
            content = content.replace(/MayerGaming/gi, 'MayerGaming');
            // Specific Hero fix if not already done
            if (file === 'index.ejs') {
                content = content.replace(/>\s*MAYER\s*<\/text>/g, '>MAYER GAMING</text>');
            }
            if (content !== original) {
                fs.writeFileSync(filePath, content);
                console.log('Updated: ' + filePath);
            }
        }
    });
}

replaceInDir('.');
