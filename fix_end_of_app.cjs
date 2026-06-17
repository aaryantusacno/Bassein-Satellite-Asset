const fs = require('fs');

const appPath = 'src/app/App.tsx';
let lines = fs.readFileSync(appPath, 'utf8').split('\n');

// Keep everything up to the contact modal closing
// The contact modal closing is at `)}` followed by nothing.
// Let's find the exact line.
let cutoffIndex = -1;
for (let i = lines.length - 1; i >= 0; i--) {
  if (lines[i].includes('isContactModalOpen && (')) {
    // Find its closing
    for (let j = i; j < lines.length; j++) {
      if (lines[j].trim() === ')}' && lines[j-1].trim() === '</div>') {
        cutoffIndex = j;
        break;
      }
    }
    break;
  }
}

if (cutoffIndex === -1) {
  console.error("Could not find Contact Modal closing tag!");
  process.exit(1);
}

const preservedLines = lines.slice(0, cutoffIndex + 1);

const missingCode = `
    </div>
  );
}

export default App;

function NavItem({ label }: { label: string }) {
  return (
    <button className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-2xl transition-colors duration-200 text-slate-100">
      {label}
    </button>
  );
}

function DropdownNav({
  label,
  items,
}: {
  label: string;
  items: (string | { label: string, url: string })[];
}) {
  return (
    <div className="relative group">
      <button
        className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-2xl transition-colors duration-200 flex items-center gap-1 text-slate-100"
      >
        {label}
        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
      </button>
      <div className="absolute top-full right-0 mt-2 w-64 bg-[#0a1930]/90 backdrop-blur-[18px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/20 overflow-hidden py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        {items.map((item, index) => {
          const isObj = typeof item !== 'string';
          const itemLabel = isObj ? item.label : item;
          const itemUrl = isObj ? item.url : '#';
          
          if (isObj && itemUrl !== '#') {
            return (
              <a
                key={index}
                href={itemUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white"
              >
                {itemLabel}
              </a>
            );
          }
          return (
            <button
              key={index}
              className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white"
            >
              {itemLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FieldCard({ name, oil, gas, cond, water, colorClass }: { name: string, oil: string, gas: string, cond: string, water: string, colorClass?: string }) {
  return (
    <div className={\`transition-colors rounded-2xl p-4 border flex flex-col items-center justify-center group hover:-translate-y-1 transform duration-300 aspect-square shadow-sm \${colorClass || 'bg-white/5 border-white/10 hover:bg-white/10'}\`}>
      <p className="font-bold mb-3 text-center text-base text-slate-100">{name}</p>
      <div className="grid grid-cols-2 gap-3 w-full">
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Oil</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{oil}</span>
        </div>
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Gas</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{gas}</span>
        </div>
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Cond</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{cond}</span>
        </div>
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Water</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{water}</span>
        </div>
      </div>
    </div>
  );
}

function InfoButton({ icon, label, colorClass, onClick }: { icon: React.ReactNode; label: string; colorClass?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={\`w-full flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 group hover:translate-x-1 \${colorClass || 'bg-transparent hover:bg-white/10'}\`}>
      <div className="p-1 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors shadow-sm scale-90">{icon}</div>
      <span className="text-[11px] font-bold text-slate-300 group-hover:text-white transition-colors duration-200 flex-1 text-left">{label}</span>
      <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-white transition-colors duration-200" />
    </button>
  );
}

function QuickButton({ icon, label, colorClass, onClick }: { icon: React.ReactNode; label: string; colorClass?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={\`flex flex-col items-center justify-center gap-2 p-4 border rounded-2xl transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg \${colorClass || 'bg-white/5 border-white/10 hover:bg-white/10'}\`}>
      <div className="p-3 rounded-full bg-black/20 group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-xs font-semibold text-center text-slate-300 group-hover:text-white transition-colors duration-200">{label}</span>
    </button>
  );
}
`;

fs.writeFileSync(appPath, preservedLines.join('\\n') + missingCode, 'utf8');
console.log('App.tsx end fixed successfully!');
