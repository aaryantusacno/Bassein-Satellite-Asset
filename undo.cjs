const fs = require('fs');

let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// 1. Revert the Grid Order
code = code.replace(/<div className="lg:col-span-4 flex flex-col gap-8 order-3">/g, '<div className="lg:col-span-3 flex flex-col gap-8">');
code = code.replace(/<div className="lg:col-span-8 flex flex-col gap-8 order-2">/g, '<div className="lg:col-span-6 flex flex-col gap-8">');
code = code.replace(/<div className="lg:col-span-12 flex flex-col lg:flex-row gap-8 order-1">([\s\S]*?)<div className="flex-1 flex flex-col gap-8">/g, '<div className="lg:col-span-3 flex flex-col gap-8">');
// Since I added an extra <div className="flex-1 flex flex-col gap-8">, I need to remove its closing tags.
// It's easier to just do precise replace for the Right Column:
code = code.replace(/<div className="lg:col-span-12 flex flex-col lg:flex-row gap-8 order-1">\s*<div className="flex-1 flex flex-col gap-8">/, '<div className="lg:col-span-3 flex flex-col gap-8">');
code = code.replace(/<\/div>\s*<\/div>\s*<\/div>\s*<div className="p-6 space-y-4">/, '</div>\n          </div>\n          <div className="p-6 space-y-4">');

// 2. Revert the Update Portal
// I'll just use a massive replace from the `group_portal.cjs` file contents.
const oldPortal = `<div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto pr-2 pb-4">
                {[
                  { label: 'Delete', color: 'bg-red-500/10 text-[#00B8D9] border-red-500/30 hover:bg-red-500/20', icon: <X className="w-6 h-6 opacity-80 group-hover:opacity-100 transition-opacity" /> },
                  { label: 'Upload Images of ED' },
                  { label: 'UPLOAD SENIOR OFFICIALS IMAGES' },
                  { label: 'Upload Sliding Images' },
                  { label: 'Upload Gallery Images' },
                  { label: 'Upload Organogram B&S Asset' },
                  { label: 'Upload Organogram SST' },
                  { label: 'Upload Organogram ST' },
                  { label: 'Upload Monthly Production Plan' },
                  { label: 'Upload Reports and Manuals' },
                  { label: 'Upload Internal Orders' },
                  { label: 'Upload Annual Reports' },
                  { label: 'Upload Monthly Reports' },
                  { label: 'Upload DO Letters' },
                  { label: 'Upload Telephone Directory' },
                  { label: 'Upload BPA Highlights' },
                  { label: 'Upload BPA Reports' },
                  { label: 'Upload BPA Trainings' },
                  { label: 'Upload BPA Misc' },
                  { label: 'Upload Technical Sessions' },
                ].map((btn, i) => (
                  <button 
                    key={i}
                    onClick={() => {
                      if (btn.label === 'Delete') {
                        setDeleteMode(!deleteMode);
                      } else {
                        setActiveUploadType(btn.label);
                        setShowUploadModal(true);
                      }
                    }}
                    className={\`group \${btn.color || 'bg-[#0F2A44]/50 border-[#12314D] hover:bg-[#12314D]'} px-6 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 border shadow-sm\`}
                  >
                    {btn.icon || <Upload className="w-5 h-5 text-[#00B8D9] opacity-70 group-hover:opacity-100 group-hover:-translate-y-1 transition-all" />}
                    <span className={btn.label === 'Delete' ? '' : 'text-[#C7D4E2] group-hover:text-white'}>{btn.label}</span>
                  </button>
                ))}
              </div>`;

const portalRegex = /<div className="relative z-10 flex flex-col gap-6 overflow-y-auto pr-2 pb-4">[^]*?\}\)\]\.map\(\(category, idx\) => \([^]*?\)\)\}\n\s*<\/div>/;
code = code.replace(portalRegex, oldPortal);

// 3. Revert solid colors back to glassmorphism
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
  const regex = new RegExp('className="bg-\\[#0F2A44\\] rounded-xl border border-\\[#12314D\\] shadow-sm([^"]*?)"([\\s\\S]*?)<h3[^>]*>' + m.text, 'g');
  
  code = code.replace(regex, (match, hoverPart, inBetween) => {
    // Reverse hover:border-[#00B8D9]/50 back to the original hover
    let hoverFixed = hoverPart.replace(/hover:border-\[#00B8D9\]\/50/g, 'hover:border-' + m.color + '-500/30');
    return 'className="bg-' + m.color + '-500/10 backdrop-blur-[18px] rounded-3xl border border-' + m.color + '-500/20 shadow-[0_8px_32px_rgba(' + m.rgb + ',0.12)]' + hoverFixed + '"' + inBetween + '<h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2 text-white">' + m.text;
  });
});

// Revert primary text colors back
code = code.replace(/text-\[#C7D4E2\]/g, 'text-blue-200');
code = code.replace(/text-\[#00B8D9\]/g, 'text-cyan-400');
code = code.replace(/bg-\[#071B2E\]/g, 'bg-black');

// Revert production metrics colors
code = code.replace(/bg-\[#00B8D9\]\/20/g, 'bg-cyan-500/20');
code = code.replace(/bg-\[#00A651\]\/20/g, 'bg-green-500/20');
code = code.replace(/text-\[#00A651\]/g, 'text-green-300');
code = code.replace(/bg-\[#FFB300\]\/20/g, 'bg-orange-500/20');
code = code.replace(/text-\[#FFB300\]/g, 'text-orange-300');
code = code.replace(/bg-\[#4A90E2\]\/20/g, 'bg-blue-500/20');
code = code.replace(/text-\[#4A90E2\]/g, 'text-blue-300');

// Revert internal border colors
code = code.replace(/border-\[#12314D\]/g, 'border-white/20');

fs.writeFileSync('src/app/App.tsx', code);
console.log('Undone');
