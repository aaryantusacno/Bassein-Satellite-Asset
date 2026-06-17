const fs = require('fs');

const transcriptPath = `C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\19538d3b-6b41-4a5c-ad79-3c9a5ce0bedb\\.system_generated\\logs\\transcript.jsonl`;
const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n').filter(Boolean);

let found = false;
for (const line of lines) {
    try {
        const step = JSON.parse(line);
        if (step.step_index === 446 && step.type === 'VIEW_FILE') {
            fs.writeFileSync('App_step446.txt', step.content);
            found = true;
            break;
        }
    } catch (e) {}
}

if (!found) {
    console.log("Not found step 446 VIEW_FILE");
} else {
    console.log("Saved to App_step446.txt");
}
