const fs = require('fs');

let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// Replace standard headers
const h3Regex = /<h3 className="text-lg font-bold mb-4 border-b border-white\/20 pb-2 text-white bg-([a-z]+)-500\/20 px-4 py-2 rounded-xl inline-block w-fit">(.*?)<\/h3>/g;

code = code.replace(h3Regex, (match, color, content) => {
  return `<h3 className="text-lg font-bold mb-4 border-b-2 border-${color}-500/40 text-white bg-${color}-500/20 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">${content}</h3>`;
});

// Replace "Top Stories / Latest Updates" header
const topStoriesRegex = /<div className="mb-4 border-b border-white\/20 pb-2 bg-emerald-500\/20 px-4 py-2 rounded-xl inline-block w-fit">([\s\S]*?)<\/div>/;

code = code.replace(topStoriesRegex, (match, content) => {
  return `<div className="mb-4 border-b-2 border-emerald-500/40 bg-emerald-500/20 px-6 py-4 -mx-6 -mt-6 rounded-t-[1.35rem]">
${content.trim()}
              </div>`;
});

fs.writeFileSync('src/app/App.tsx', code);
console.log('App.tsx updated for full width headers');
