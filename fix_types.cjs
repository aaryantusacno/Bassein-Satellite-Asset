const fs = require('fs');

let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// Fix InfoButton definition
appTsx = appTsx.replace(
  /function InfoButton\(\{ icon, label \}: \{ icon: React\.ReactNode; label: string \}\) \{/g,
  `function InfoButton({ icon, label, colorClass = 'bg-purple-600/40 hover:bg-purple-500/60' }: { icon: React.ReactNode; label: string; colorClass?: string }) {`
);

// Fix QuickButton definition
appTsx = appTsx.replace(
  /function QuickButton\(\{ icon, label, onClick \}: \{ icon: React\.ReactNode; label: string; onClick\?: \(\) => void \}\) \{/g,
  `function QuickButton({ icon, label, onClick, colorClass = 'bg-blue-600/40 hover:bg-blue-500/60' }: { icon: React.ReactNode; label: string; onClick?: () => void; colorClass?: string }) {`
);

// Fix BarChart typo
appTsx = appTsx.replace(
  /<BarChart className=/g,
  `<BarChart3 className=`
);

fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('App.tsx types fixed');
