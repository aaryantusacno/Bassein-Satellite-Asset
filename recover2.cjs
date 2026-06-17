const fs = require('fs');

function reconstruct() {
    const transcriptPath = `C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\19538d3b-6b41-4a5c-ad79-3c9a5ce0bedb\\.system_generated\\logs\\transcript.jsonl`;
    const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n').filter(Boolean);

    let appLines = fs.readFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\App.tsx.backup', 'utf8').split('\n');

    for (const line of lines) {
        try {
            const step = JSON.parse(line);
            if (step.tool_calls) {
                for (const call of step.tool_calls) {
                    if (call.name === 'multi_replace_file_content') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            if (call.args.Description && call.args.Description.includes('Clean up unused imports')) {
                                console.log("Stopping at bad edit...");
                                fs.writeFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\App.tsx.perfect', appLines.join('\n'));
                                return;
                            }
                            const chunks = typeof call.args.ReplacementChunks === 'string' ? JSON.parse(call.args.ReplacementChunks) : call.args.ReplacementChunks;
                            // Sort chunks in descending order of start line so we don't mess up subsequent line numbers in the same file!
                            chunks.sort((a, b) => b.StartLine - a.StartLine);
                            for (const chunk of chunks) {
                                const start = chunk.StartLine - 1;
                                const end = chunk.EndLine;
                                const replacementLines = chunk.ReplacementContent.split('\n');
                                appLines.splice(start, end - start, ...replacementLines);
                            }
                        }
                    } else if (call.name === 'replace_file_content') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            const start = call.args.StartLine - 1;
                            const end = call.args.EndLine;
                            const replacementLines = call.args.ReplacementContent.split('\n');
                            appLines.splice(start, end - start, ...replacementLines);
                        }
                    } else if (call.name === 'write_to_file') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            appLines = call.args.CodeContent.split('\n');
                        }
                    }
                }
            }
        } catch (e) { }
    }
    fs.writeFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\App.tsx.perfect', appLines.join('\n'));
    console.log("Finished!");
}

reconstruct();
