const fs = require('fs');

function dump() {
    const transcriptPath = `C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\19538d3b-6b41-4a5c-ad79-3c9a5ce0bedb\\.system_generated\\logs\\transcript.jsonl`;
    const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n').filter(Boolean);

    let output = "";
    
    for (const line of lines) {
        try {
            const step = JSON.parse(line);
            if (step.tool_calls) {
                for (const call of step.tool_calls) {
                    if (call.name === 'write_to_file') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            output += `\n\n=== FULL WRITE at step ${step.step_index} ===\n`;
                            output += call.args.CodeContent;
                        }
                    } else if (call.name === 'replace_file_content') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            if (call.args.ReplacementContent && call.args.ReplacementContent.length > 5000) {
                                output += `\n\n=== MASSIVE REPLACE at step ${step.step_index} ===\n`;
                                output += call.args.ReplacementContent;
                            }
                        }
                    }
                }
            }
        } catch (e) { }
    }
    
    fs.writeFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\dump2.txt', output);
    console.log("Dumped massive edits to dump2.txt");
}

dump();
