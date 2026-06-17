const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// The regex will match all instances of hover:border-{color}-500/30 in the dashboard container classes.
// Note: It's important to only match the ones that are for the large containers.
// The string 'shadow-[0_8px_32px_rgba' is unique to these containers, so we can use that to ensure we target correctly if needed.
// However, all hover:border-*-500/30 in App.tsx seem to belong to these containers.

code = code.replace(/hover:border-[a-z]+-500\/30/g, 'hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]');

fs.writeFileSync('src/app/App.tsx', code);
console.log('Hover borders updated');
