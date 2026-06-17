const fs = require('fs');

let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// 1. Light mode background canvas fix (make overlay transparent so lines show)
code = code.replace(
  /className=\{\`absolute inset-0 transition-all duration-1000 \$\{isLightMode \? 'bg-slate-50\/40 backdrop-blur-md' : 'bg-\[#000000\]\/20'\}\`\}/g,
  "className={`absolute inset-0 transition-all duration-1000 ${isLightMode ? 'bg-transparent' : 'bg-[#000000]/20'}`}"
);

// 2. Remove hardcoded calendar events
code = code.replace(
  /const \[calendarEvents, setCalendarEvents\] = useState<Record<number, string>>\(\{ 15: "Technical Session: Subsea", 22: "Monthly Safety Drill", 29: "Birthdays: May 29" \}\);/g,
  "const [calendarEvents, setCalendarEvents] = useState<Record<number, string>>({});"
);

// 3. Open Internal Orders in a new tab instead of lightbox
code = code.replace(
  /onClick=\{\(\) => setLightboxImage\(order\.url \|\| '\/dummy\.pdf'\)\}/g,
  "onClick={() => window.open(order.url || '/dummy.pdf', '_blank')}"
);

// 4. Dropdown Nav styling fix
code = code.replace(
  /className="absolute top-full right-0 mt-2 w-48 bg-\[#0a1930\]\/90/g,
  'className="dropdown-menu absolute top-full right-0 mt-2 w-48 bg-[#0a1930]/90'
);

code = code.replace(
  /className="absolute top-full right-0 mt-2 w-64 bg-\[#0a1930\]\/90/g,
  'className="dropdown-menu absolute top-full right-0 mt-2 w-64 bg-[#0a1930]/90'
);

// Append light-theme override for dropdown-menu inside the <style> block
const styleInject = `
          .light-theme .dropdown-menu { background-color: rgba(255, 255, 255, 0.95) !important; border-color: #e2e8f0 !important; }
          .light-theme .dropdown-menu button { color: #334155 !important; }
          .light-theme .dropdown-menu button:hover { background-color: #f1f5f9 !important; color: #0f172a !important; }
          .light-theme .dropdown-menu .text-white { color: #0f172a !important; }
          .light-theme .dropdown-menu .text-cyan-400 { color: #0284c7 !important; }
`;
code = code.replace(
  /(\.light-theme \.text-white \{ color: #0f172a !important; \})/,
  `$1\n${styleInject}`
);


// 5. Move background color from containers to their h3 headers
const containerRegex = /className="bg-([a-z]+)-500\/20 backdrop-blur-\[18px\] rounded-3xl border-2 border-\1-500\/40([^>]+)>\s*<h3 className="text-lg font-bold mb-4 border-b border-white\/20 pb-2 text-white"/g;

code = code.replace(containerRegex, (match, color, rest) => {
  return \`className="bg-black/5 backdrop-blur-[18px] rounded-3xl border-2 border-\${color}-500/40\${rest}>
                <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2 text-white bg-\${color}-500/20 px-4 py-2 rounded-xl inline-block w-fit"\`;
});


// Also handle Quick Access which might have different H3 class
const quickAccessRegex = /className="bg-([a-z]+)-500\/20 backdrop-blur-\[18px\] rounded-3xl border-2 border-\1-500\/40([^>]+)>\s*<h3 className="text-lg font-bold mb-4 border-b border-white\/20 pb-2 text-white">Quick Access<\/h3>/g;
code = code.replace(quickAccessRegex, (match, color, rest) => {
  return \`className="bg-black/5 backdrop-blur-[18px] rounded-3xl border-2 border-\${color}-500/40\${rest}>
                  <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2 text-white bg-\${color}-500/20 px-4 py-2 rounded-xl inline-block w-fit">Quick Access</h3>\`;
});

// Write changes
fs.writeFileSync('src/app/App.tsx', code);
console.log('App.tsx updated');
