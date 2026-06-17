const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// Update the inner container padding and the weekday labels
code = code.replace(
  /<div className="bg-white\/5 rounded-2xl p-4 border border-white\/20">[\s\S]*?<div className="grid grid-cols-7 gap-2 text-center">/,
  `<div className="bg-white/5 rounded-2xl p-3 border border-white/20">
                    <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                        <div key={day} className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider">{day}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">`
);

// Update empty days sizing
code = code.replace(/<div key=\{`empty-\$\{i\}`\} className="text-sm py-2"><\/div>/g, '<div key={`empty-${i}`} className="text-sm py-1.5"></div>');

// Update populated days sizing
code = code.replace(/className=\{`group relative text-sm py-2 rounded-2xl cursor-pointer transition-colors duration-200 \$\{/g, 'className={`group relative text-xs py-1.5 rounded-xl cursor-pointer transition-colors duration-200 ${');

fs.writeFileSync('src/app/App.tsx', code);
console.log('Calendar styles updated successfully');
