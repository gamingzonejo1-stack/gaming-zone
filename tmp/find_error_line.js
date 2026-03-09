const ejs = require('ejs');
const fs = require('fs');

const filename = 'C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs';
const lines = fs.readFileSync(filename, 'utf8').split('\n');

function checkRange(start, end) {
    const chunk = lines.slice(0, end).join('\n');
    // We need to close any open EJS tags to avoid EOF errors
    const openTags = (chunk.match(/<%/g) || []).length;
    const closedTags = (chunk.match(/%>/g) || []).length;
    let modifiedChunk = chunk;
    if (openTags > closedTags) {
        modifiedChunk += ' %>'.repeat(openTags - closedTags);
    }

    // We also need to close any open JS braces { to avoid syntax errors
    // but this is harder. Let's just try to compile and see if we get a specific error.
    try {
        ejs.compile(modifiedChunk, { filename });
        return true;
    } catch (err) {
        if (err.message.includes('Unexpected token') || err.message.includes('Invalid or unexpected token')) {
            return false;
        }
        // If it's a different error (like missing }), it might just be the chunking.
        return true;
    }
}

let low = 1;
let high = lines.length;
let lastKnownGood = 0;

while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (checkRange(0, mid)) {
        lastKnownGood = mid;
        low = mid + 1;
    } else {
        high = mid - 1;
    }
}

console.log('Potential error line:', lastKnownGood + 1);
console.log('Line content:', lines[lastKnownGood]);
