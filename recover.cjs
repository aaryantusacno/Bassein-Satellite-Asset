const fs = require('fs');

function reconstruct() {
    const transcriptPath = `C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\19538d3b-6b41-4a5c-ad79-3c9a5ce0bedb\\.system_generated\\logs\\transcript.jsonl`;
    const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n').filter(Boolean);

    let appTsx = fs.readFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\App.tsx.backup', 'utf8');

    // we will apply all changes sequentially until the step where I broke it.
    for (const line of lines) {
        try {
            const step = JSON.parse(line);
            if (step.tool_calls) {
                for (const call of step.tool_calls) {
                    if (call.name === 'write_to_file') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            // If I ever did a full write_to_file, take that as base
                            appTsx = call.args.CodeContent;
                        }
                    } else if (call.name === 'replace_file_content') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            const { TargetContent, ReplacementContent, StartLine, EndLine } = call.args;
                            // Basic naive replacement (ignores lines but finds exact match)
                            if (appTsx.includes(TargetContent)) {
                                appTsx = appTsx.replace(TargetContent, ReplacementContent);
                            }
                        }
                    } else if (call.name === 'multi_replace_file_content') {
                        if (call.args.TargetFile && call.args.TargetFile.includes('App.tsx')) {
                            // STOP BEFORE THE BAD ONES. The bad one's description was "Clean up unused imports and variables in App.tsx"
                            if (call.args.Description && call.args.Description.includes('Clean up unused imports')) {
                                console.log("Stopping at the bad cleanup edit...");
                                fs.writeFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\App.tsx.recovered', appTsx);
                                return;
                            }

                            const chunks = JSON.parse(call.args.ReplacementChunks);
                            for (const chunk of chunks) {
                                if (appTsx.includes(chunk.TargetContent)) {
                                    appTsx = appTsx.replace(chunk.TargetContent, chunk.ReplacementContent);
                                } else {
                                    console.log("Could not find target content in App.tsx:", chunk.TargetContent.substring(0, 50));
                                }
                            }
                        }
                    }
                }
            }
        } catch (e) {
            // ignore JSON parse errors or other errors
        }
    }
    
    fs.writeFileSync('C:\\Users\\dell\\Downloads\\Front End Interface Design (4) - Copy\\src\\app\\App.tsx.recovered', appTsx);
    console.log("Finished applying all edits to the end of transcript.");
}

reconstruct();
