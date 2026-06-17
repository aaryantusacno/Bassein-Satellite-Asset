const fs = require('fs');

let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// Fix button text colors so they ignore light mode overrides and stay perfectly readable
appTsx = appTsx.replace(
  /text-slate-200 group-hover:text-white/g,
  'text-[#f8fafc] group-hover:text-[#ffffff]'
);
appTsx = appTsx.replace(
  /text-slate-200\/50 group-hover:text-cyan-400/g,
  'text-[#f8fafc]/60 group-hover:text-[#22d3ee]'
);

// Remove the remaining "pink/rose" container colors
// Birthdays Container -> Indigo
appTsx = appTsx.replace(/border-rose-500\/40\s+text-white\s+force-white-header\s+bg-rose-900\/90\s+px-6\s+py-4\s+-mx-6\s+-mt-6\s+rounded-t-3xl">Birthdays/g, 'border-indigo-500/40 text-white force-white-header bg-indigo-900/90 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Birthdays');
appTsx = appTsx.replace(/bg-black\/5\s+backdrop-blur-\[18px\]\s+rounded-3xl\s+border-2\s+border-rose-500\/40/g, 'bg-black/5 backdrop-blur-[18px] rounded-3xl border-2 border-indigo-500/40');
appTsx = appTsx.replace(/text-rose-400/g, 'text-[#818cf8]'); // indigo-400

// Superannuations Container -> Slate
appTsx = appTsx.replace(/border-rose-500\/40\s+text-white\s+force-white-header\s+bg-rose-900\/90\s+px-6\s+py-4\s+-mx-6\s+-mt-6\s+rounded-t-3xl">Superannuations/g, 'border-slate-500/40 text-white force-white-header bg-slate-800/90 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Superannuations');
appTsx = appTsx.replace(/bg-black\/5\s+backdrop-blur-\[18px\]\s+rounded-3xl\s+border-2\s+border-rose-500\/40/g, 'bg-black/5 backdrop-blur-[18px] rounded-3xl border-2 border-slate-500/40');


// Wait, what about the buttons that had 'bg-rose-700/80'?
// The user doesn't like pink/rose anywhere. I will replace bg-rose-700/80 with bg-slate-700/80.
appTsx = appTsx.replace(/bg-rose-700\/80 hover:bg-rose-600/g, 'bg-slate-700/80 hover:bg-slate-600');

fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('Final color tweaks applied');
