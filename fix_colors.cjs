const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

const mapping = [
  { text: 'ED ASSET-MANAGER', color: 'amber', rgb: '245,158,11' },
  { text: 'SENIOR OFFICERS', color: 'indigo', rgb: '99,102,241' },
  { text: 'Birthdays On May-29', color: 'pink', rgb: '236,72,153' },
  { text: 'Superannuations - May', color: 'rose', rgb: '244,63,94' },
  { text: 'Top Stories', color: 'cyan', rgb: '6,182,212' },
  { text: 'Internal Orders and Reports', color: 'emerald', rgb: '16,185,129' },
  { text: 'Technical Sessions', color: 'blue', rgb: '59,130,246' },
  { text: 'Gallery', color: 'purple', rgb: '168,85,247' },
  { text: 'Calendar', color: 'orange', rgb: '249,115,22' },
  { text: 'Quick Access', color: 'teal', rgb: '20,184,166' },
  { text: 'Production Details', color: 'sky', rgb: '14,165,233' },
  { text: 'Information Panel', color: 'fuchsia', rgb: '217,70,239' },
  { text: 'Field Wise Production Chart', color: 'violet', rgb: '139,92,246' }
];

mapping.forEach(m => {
  const regex = new RegExp('className="bg--500/30 backdrop-blur-\\[18px\\] rounded-3xl border-2 border--500/50 shadow-\\[0_0_50px_rgba\\(,0\\.35\\),inset_0_1px_1px_rgba\\(255,255,255,0\\.3\\)\\]([^"]*?)"([\\s\\S]*?)<h3[^>]*>' + m.text, 'g');
  
  code = code.replace(regex, (match, hoverPart, inBetween) => {
    return 'className="bg-' + m.color + '-500/10 backdrop-blur-[18px] rounded-3xl border border-' + m.color + '-500/20 shadow-[0_8px_32px_rgba(' + m.rgb + ',0.12)]' + hoverPart + '"' + inBetween + '<h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2 text-white">' + m.text;
  });
});

// Also fix the login error div
code = code.replace(/bg--500\/30 border-2 border--500\/50/g, 'bg-red-500/10 border border-red-500/20');

fs.writeFileSync('src/app/App.tsx', code);
console.log('Fixed');
