const fs = require('fs');

const lines = fs.readFileSync('C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\b26a31d2-3a16-4885-8325-e6ba1c8c8558\\.system_generated\\logs\\transcript.jsonl', 'utf8').split('\n');
let diffBlock = '';
for (let i = lines.length - 1; i >= 0; i--) {
  if (lines[i].includes('multi_replace_file_content') && lines[i].includes('diff_block_start')) {
    const json = JSON.parse(lines[i]);
    const content = json.content || json.output;
    if (content) {
      diffBlock = content;
      break;
    } else {
      console.log('Found it but no content');
    }
  }
}

if (!diffBlock) {
  for (let i = lines.length - 1; i >= 0; i--) {
    if (lines[i].includes('diff_block_start')) {
      diffBlock = JSON.parse(lines[i]).content || JSON.parse(lines[i]).output;
      if (diffBlock) break;
    }
  }
}

if (diffBlock) {
  fs.writeFileSync('diff_dump.txt', diffBlock);
  console.log('Saved to diff_dump.txt');
} else {
  console.log('Not found');
}
