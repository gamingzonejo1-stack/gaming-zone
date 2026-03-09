const http = require('http');

http.get('http://localhost:3000/admin?view=orders', (res) => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', () => {
        const scripts = data.match(/<script\b[^>]*>([\s\S]*?)<\/script>/gi);
        if (!scripts) {
            console.log('No scripts found');
            return;
        }

        scripts.forEach((s, idx) => {
            // Extract content
            let content = s.replace(/<script\b[^>]*>/i, '').replace(/<\/script>/i, '');
            try {
                new Function(content);
            } catch (e) {
                console.log(`\n\n--- ERROR in script ${idx} ---`);
                console.log(e.message);
                console.log(content.substring(0, 200) + '...');
            }
        });
        console.log('Done scanning ' + scripts.length + ' scripts.');
    });
}).on('error', e => console.error(e));
