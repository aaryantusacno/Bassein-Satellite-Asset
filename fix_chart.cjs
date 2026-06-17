const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// 1. Fix the Violet container that got missed
code = code.replace(/<div className="bg-\[#0F2A44\] rounded-xl border border-white\/20 shadow-sm hover:border-\[#00B8D9\]\/50[\s\S]*?p-6 flex flex-col lg:h-\[400px\]\">/, '<div className="bg-violet-500/10 backdrop-blur-[18px] rounded-3xl border border-violet-500/20 shadow-[0_8px_32px_rgba(139,92,246,0.12)] hover:border-violet-500/30 transition-all duration-300 p-6 flex flex-col lg:h-[400px]">');

// 2. Fix the premature closing tag
code = code.replace(/                    \}\)\)}\n                    <\/div>\n              <\/div>\n                <\/div>\n                <div className="flex-1 w-full h-full">/, '                    }))}\n                  </div>\n                </div>\n                <div className="flex-1 w-full h-full">');

fs.writeFileSync('src/app/App.tsx', code);
console.log('Fixed Chart Container');
