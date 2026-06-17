const fs = require('fs');

let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// 1. Container Headers Overhaul
appTsx = appTsx.replace(/bg-fuchsia-900\/90/g, 'bg-slate-900/90');
appTsx = appTsx.replace(/border-fuchsia-500\/40/g, 'border-slate-500/40');

appTsx = appTsx.replace(/bg-orange-900\/90/g, 'bg-amber-900/90');
appTsx = appTsx.replace(/border-orange-500\/40/g, 'border-amber-500/40');

appTsx = appTsx.replace(/bg-violet-900\/90/g, 'bg-indigo-900/90');
appTsx = appTsx.replace(/border-violet-500\/40/g, 'border-indigo-500/40');

appTsx = appTsx.replace(/bg-pink-900\/90/g, 'bg-rose-900/90');
appTsx = appTsx.replace(/border-pink-500\/40/g, 'border-rose-500/40');

// (Keep emerald, blue, teal, sky, rose for other containers)

// 2. Action Buttons Colors (InfoButton)
const infoColors = ['bg-rose-500/40 hover:bg-rose-400/60', 'bg-amber-500/40 hover:bg-amber-400/60', 'bg-emerald-500/40 hover:bg-emerald-400/60', 'bg-indigo-500/40 hover:bg-indigo-400/60'];
const newInfoColors = ['bg-blue-700/80 hover:bg-blue-600', 'bg-teal-700/80 hover:bg-teal-600', 'bg-indigo-700/80 hover:bg-indigo-600', 'bg-slate-700/80 hover:bg-slate-600'];
infoColors.forEach((oldColor, i) => {
  // We don't know exactly which info button got which color because we mapped them sequentially,
  // so we'll just globally replace the exact string
  appTsx = appTsx.split(oldColor).join(newInfoColors[i]);
});

// Action Buttons Colors (QuickButton)
const quickColors = [
  'bg-cyan-600/50 hover:bg-cyan-500/70', 'bg-violet-600/50 hover:bg-violet-500/70', 
  'bg-fuchsia-600/50 hover:bg-fuchsia-500/70', 'bg-pink-600/50 hover:bg-pink-500/70',
  'bg-teal-600/50 hover:bg-teal-500/70', 'bg-yellow-600/50 hover:bg-yellow-500/70',
  'bg-orange-600/50 hover:bg-orange-500/70', 'bg-red-600/50 hover:bg-red-500/70'
];
const newQuickColors = [
  'bg-sky-700/80 hover:bg-sky-600', 'bg-indigo-700/80 hover:bg-indigo-600', 
  'bg-blue-700/80 hover:bg-blue-600', 'bg-teal-700/80 hover:bg-teal-600',
  'bg-slate-700/80 hover:bg-slate-600', 'bg-amber-700/80 hover:bg-amber-600',
  'bg-emerald-700/80 hover:bg-emerald-600', 'bg-rose-700/80 hover:bg-rose-600'
];
quickColors.forEach((oldColor, i) => {
  appTsx = appTsx.split(oldColor).join(newQuickColors[i]);
});

// Default prop replacements for InfoButton and QuickButton
appTsx = appTsx.replace(/colorClass = 'bg-purple-600\/40 hover:bg-purple-500\/60'/g, `colorClass = 'bg-indigo-700/80 hover:bg-indigo-600'`);
appTsx = appTsx.replace(/colorClass = 'bg-blue-600\/40 hover:bg-blue-500\/60'/g, `colorClass = 'bg-blue-700/80 hover:bg-blue-600'`);


// 3. Production Detail Cards
appTsx = appTsx.replace(/bg-orange-500\/20 hover:bg-orange-500\/30/g, 'bg-amber-700/30 hover:bg-amber-700/50');
appTsx = appTsx.replace(/bg-blue-500\/20 hover:bg-blue-500\/30/g, 'bg-sky-700/30 hover:bg-sky-700/50');
appTsx = appTsx.replace(/bg-cyan-500\/20 hover:bg-cyan-500\/30/g, 'bg-teal-700/30 hover:bg-teal-700/50');
appTsx = appTsx.replace(/bg-indigo-500\/20 hover:bg-indigo-500\/30/g, 'bg-indigo-800/40 hover:bg-indigo-700/50');

// 4. High Contrast Text
// Replace text-blue-200 with text-slate-200 for better white-gray contrast
appTsx = appTsx.replace(/text-blue-200/g, 'text-slate-200');
appTsx = appTsx.replace(/text-slate-300/g, 'text-slate-200'); // Bump contrast

// Also bump pink-400 for birthdays to a bolder rose-400
appTsx = appTsx.replace(/text-pink-400/g, 'text-rose-400');


fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('App.tsx professional color overhaul complete.');
