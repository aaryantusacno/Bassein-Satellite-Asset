const fs = require('fs');

let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// 1. Revert header fonts to previous default (remove font-['Outfit'])
// And ensure color is visible (e.g. text-white or cyan). It's already text-white, let's keep it but remove font-['Outfit']
appTsx = appTsx.replace(/font-\['Outfit'\]/g, '');

// 2. Remove 7D, 1M, 1Y buttons from Field Wise Production Trends
const buttonBlockRegex = /<div className="flex bg-white\/5 rounded-lg p-0\.5 border border-white\/20">[\s\S]*?<\/div>/;
appTsx = appTsx.replace(buttonBlockRegex, '');

// 3. Information Panel and Quick Access - add different colors to buttons
// Let's find QuickButton usage and InfoButton usage and inject style props or className strings.
// Since they are components defined outside or inside App.tsx, let's check if QuickButton accepts color class.
// Actually, let's just find and replace the hardcoded "bg-[color]" inside them. Wait, they are reusable components!
// We must modify their usage or the component definition to accept a random/preset color.
// Wait, I can just modify the QuickButton and InfoButton definitions to take a `colorClass` prop.
// Let's modify the definitions first.
if (!appTsx.includes('colorClass?: string')) {
  appTsx = appTsx.replace(
    /function QuickButton\(\{ icon, label, onClick \}: \{ icon: React\.ReactNode, label: string, onClick\?: \(\) => void \}\) \{/g,
    `function QuickButton({ icon, label, onClick, colorClass = 'bg-blue-600/40 hover:bg-blue-500/60' }: { icon: React.ReactNode, label: string, onClick?: () => void, colorClass?: string }) {`
  );
  appTsx = appTsx.replace(
    /className="flex flex-col items-center justify-center p-4 bg-blue-600\/40 rounded-2xl hover:bg-blue-500\/60 border border-white\/20 transition-all group font-bold shadow-md"/g,
    `className={\`flex flex-col items-center justify-center p-4 rounded-2xl border border-white/20 transition-all group font-bold shadow-md \${colorClass}\`}`
  );

  appTsx = appTsx.replace(
    /function InfoButton\(\{ icon, label \}: \{ icon: React\.ReactNode, label: string \}\) \{/g,
    `function InfoButton({ icon, label, colorClass = 'bg-purple-600/40 hover:bg-purple-500/60' }: { icon: React.ReactNode, label: string, colorClass?: string }) {`
  );
  appTsx = appTsx.replace(
    /className="flex items-center gap-3 bg-purple-600\/40 hover:bg-purple-500\/60 rounded-2xl p-4 border border-white\/20 transition-colors group cursor-pointer font-bold shadow-md"/g,
    `className={\`flex items-center gap-3 rounded-2xl p-4 border border-white/20 transition-colors group cursor-pointer font-bold shadow-md \${colorClass}\`}`
  );
}

// Update the invocations of InfoButton
const infoColors = ['bg-rose-500/40 hover:bg-rose-400/60', 'bg-amber-500/40 hover:bg-amber-400/60', 'bg-emerald-500/40 hover:bg-emerald-400/60', 'bg-indigo-500/40 hover:bg-indigo-400/60'];
let infoCount = 0;
appTsx = appTsx.replace(/<InfoButton icon=\{<([A-Za-z]+).*?\/>\} label="(.*?)" \/>/g, (match, icon, label) => {
  const color = infoColors[infoCount % infoColors.length];
  infoCount++;
  return `<InfoButton icon={<${icon} className="w-4 h-4 text-white" />} label="${label}" colorClass="${color}" />`;
});

// Update the invocations of QuickButton
const quickColors = [
  'bg-cyan-600/50 hover:bg-cyan-500/70', 'bg-violet-600/50 hover:bg-violet-500/70', 
  'bg-fuchsia-600/50 hover:bg-fuchsia-500/70', 'bg-pink-600/50 hover:bg-pink-500/70',
  'bg-teal-600/50 hover:bg-teal-500/70', 'bg-yellow-600/50 hover:bg-yellow-500/70',
  'bg-orange-600/50 hover:bg-orange-500/70', 'bg-red-600/50 hover:bg-red-500/70'
];
let quickCount = 0;
appTsx = appTsx.replace(/<QuickButton icon=\{<([A-Za-z]+).*?\/>\} label="(.*?)" onClick=\{(.*?)\} \/>/g, (match, icon, label, onClick) => {
  const color = quickColors[quickCount % quickColors.length];
  quickCount++;
  return `<QuickButton icon={<${icon} className="w-5 h-5 text-white" />} label="${label}" onClick={${onClick}} colorClass="${color}" />`;
});


// 4. REMOVE THE Field Wise Production Chart CONTAINER
// Let's use a regex that matches from {/* Field Wise Production Trends Chart */} up to its closing </div>
const chartContainerRegex = /\s*\{\/\* Field Wise Production Trends Chart \*\/\}\s*<div className="bg-black\/5 backdrop-blur-\[18px\] rounded-3xl border-2 border-violet-500\/40[\s\S]*?<\/ResponsiveContainer>\s*<\/div>\s*<\/div>/;
appTsx = appTsx.replace(chartContainerRegex, '');

// 5. Update Footer
const footerRegex = /<footer className="w-full mt-auto bg-white\/5 backdrop-blur-\[18px\] border-t border-white\/20 py-12 px-8 \n?text-center text-slate-300">[\s\S]*?<\/footer>/;
appTsx = appTsx.replace(footerRegex, `<footer className="w-full mt-auto bg-white/5 backdrop-blur-[18px] border-t border-white/20 py-6 px-8 text-center text-slate-300">
          <div className="text-sm font-medium">
            <p>&copy; {new Date().getFullYear()} Oil and Natural Gas Corporation (ONGC). All Rights Reserved.</p>
            <p className="mt-1">Designed for internal enterprise usage.</p>
          </div>
      </footer>`);

fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('App.tsx updated for part 2');
