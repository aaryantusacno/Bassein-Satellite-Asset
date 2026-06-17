const fs = require('fs');

try {
    const data = fs.readFileSync(String.raw`C:\Users\dell\.gemini\antigravity-ide\brain\19538d3b-6b41-4a5c-ad79-3c9a5ce0bedb\.system_generated\logs\transcript.jsonl`, 'utf8');
    const lines = data.split('\n');
    const obj = JSON.parse(lines[64]);
    const content = obj.content;
    
    const contentLines = content.split('\r\n');
    let idx = -1;
    for (let i = 0; i < contentLines.length; i++) {
        if (contentLines[i].includes('Upload Internal Orders')) {
            idx = i;
            break;
        }
    }
    
    if (idx !== -1) {
        for (let i = Math.max(0, idx - 15); i < Math.min(contentLines.length, idx + 25); i++) {
            console.log(contentLines[i]);
        }
    }
} catch (e) {
    console.error(e);
}
