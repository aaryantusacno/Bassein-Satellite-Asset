const fs = require('fs');

function updateAppTsx() {
  let code = fs.readFileSync('src/app/App.tsx', 'utf8');

  // 1. Home button reload
  code = code.replace(
    /<div className="w-10 h-10 bg-white\/10 rounded-xl flex items-center justify-center border border-white\/20">/,
    '<div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 cursor-pointer" onClick={() => window.location.href = "/"}>'
  );

  // 2. Remove dot for Welcome announcement
  code = code.replace(
    /<span className="text-cyan-400 mr-2">•<\/span> \{text\}/,
    '{text !== "Welcome to Bassein & Satellite Asset" && <span className="text-cyan-400 mr-2">•</span>} {text}'
  );

  // 3. Make containers more bold and darker
  // bg-color-500/10 -> /20
  // border-color-500/20 -> border-color-500/40 and add border-2
  const containerClasses = [
    'violet', 'fuchsia', 'sky', 'teal', 'orange', 'purple', 'emerald', 'rose', 'pink', 'indigo', 'blue', 'amber'
  ];
  containerClasses.forEach(color => {
    const regex = new RegExp(`bg-${color}-500\\/10 backdrop-blur-\\[18px\\] rounded-3xl border border-${color}-500\\/20`, 'g');
    code = code.replace(regex, `bg-${color}-500/20 backdrop-blur-[18px] rounded-3xl border-2 border-${color}-500/40`);
  });

  // 4. Dropdowns text not visible in light mode -> add force-light-text to dropdowns
  code = code.replace(
    /bg-\[#0a1930\]\/90 backdrop-blur-xl rounded-2xl border border-white\/20 p-2 shadow-2xl/g,
    'bg-[#0a1930]/90 backdrop-blur-xl rounded-2xl border border-white/20 p-2 shadow-2xl force-light-text'
  );

  // 5. Update Lightbox Modal to use force-light-text so buttons are visible
  code = code.replace(
    /<div className="fixed inset-0 z-\[100\] bg-black\/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"/,
    '<div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 force-light-text"'
  );

  // 6. Search functionality
  // First, add states
  if (!code.includes('const [searchQuery, setSearchQuery] = useState(')) {
    code = code.replace(
      /const \[isCommandPaletteOpen, setIsCommandPaletteOpen\] = useState\(false\);/,
      `const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');`
    );
  }

  // Update the search modal input
  const searchInputRegex = /<input\s+autoFocus\s+type="text"\s+placeholder="Search resources, employees, production data\.\.\."\s+className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-cyan-400 text-lg"\s+\/>/;
  
  const newSearchInput = `<input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources, employees, production data..."
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-cyan-400 text-lg"
                />`;
  code = code.replace(searchInputRegex, newSearchInput);

  // Update the search results display
  const searchResultsRegex = /<div className="text-xs font-semibold text-blue-200 uppercase tracking-wider mb-2">Quick Actions<\/div>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*\)\}/;
  
  const newSearchResults = `
              {searchQuery.length > 0 ? (
                (() => {
                  const query = searchQuery.toLowerCase();
                  // Simple search across buttons and items
                  const allItems = [
                    { title: "Generate Production Report", desc: "Creates a PDF summary of the last 7 days", type: "Report" },
                    { title: "Search Directory", desc: "Find employee contact information", type: "Action" },
                    { title: "Dashboard", desc: "Main control panel", type: "View" },
                    { title: "Internal Orders", desc: "View internal corporate orders", type: "View" },
                    { title: "Technical Sessions", desc: "View technical presentations", type: "View" }
                  ];
                  const results = allItems.filter(item => item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query));
                  
                  if (results.length === 0) {
                    return <div className="text-center py-8 text-blue-200">Not found</div>;
                  }
                  return (
                    <>
                      <div className="text-xs font-semibold text-blue-200 uppercase tracking-wider mb-2">Search Results</div>
                      {results.map((result, idx) => (
                        <button key={idx} className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/10 transition-colors text-blue-200 mb-1" onClick={() => { setIsCommandPaletteOpen(false); alert(\`Opening \${result.title}\`); }}>
                          <div className="p-2 bg-blue-500/20 text-cyan-400 rounded-lg"><Search className="w-4 h-4" /></div>
                          <div>
                            <div className="text-sm font-medium text-white">{result.title}</div>
                            <div className="text-xs text-cyan-400">{result.desc}</div>
                          </div>
                        </button>
                      ))}
                    </>
                  );
                })()
              ) : (
                <>
                  <div className="text-xs font-semibold text-blue-200 uppercase tracking-wider mb-2">Quick Actions</div>
                  <button className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/10 transition-colors text-blue-200">
                    <div className="p-2 bg-blue-500/20 text-cyan-400 rounded-lg"><FileText className="w-4 h-4" /></div>
                    <div>
                      <div className="text-sm font-medium text-white">Generate Production Report</div>
                      <div className="text-xs text-cyan-400">Creates a PDF summary of the last 7 days</div>
                    </div>
                  </button>
                  <button className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/10 transition-colors text-blue-200 mt-1">
                    <div className="p-2 bg-emerald-500/20 text-cyan-400 rounded-lg"><Users className="w-4 h-4" /></div>
                    <div>
                      <div className="text-sm font-medium text-white">Search Directory</div>
                      <div className="text-xs text-cyan-400">Find employee contact information</div>
                    </div>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
`;
  code = code.replace(searchResultsRegex, newSearchResults);

  fs.writeFileSync('src/app/App.tsx', code);
  console.log('App.tsx updated');
}

function updateParticleBackground() {
  let code = fs.readFileSync('src/app/components/ParticleBackground.tsx', 'utf8');

  // Revert dark mode background to #071B2E
  code = code.replace(/navy: '#FCFBF4', \/\/ Cream & White blend/, "navy: '#071B2E',");
  code = code.replace(/midnight: '#F5F5DC', \/\/ Lighter cream/, "midnight: '#0B2740',");
  
  // Make sure lines in dark mode are visible by returning them to teal/cyan, but user asked for "dark blue" lines
  // Wait, the user specifically said "change the color of moving lines to dark blue" but also "the darkbule lines moving in the background are not viosible".
  // If the background is #071B2E (dark blue), then dark blue lines (#00008B) won't be visible! 
  // Let's use a visible blue for the lines in both modes, like #1E40AF (Tailwind blue-800) and #3B82F6 (Tailwind blue-500).
  code = code.replace(/teal: '#00008B', \/\/ Dark Blue/, "teal: '#1E40AF', // Deep Blue (Visible)");
  code = code.replace(/cyan: '#0000CD', \/\/ Medium Dark Blue/, "cyan: '#3B82F6', // Blue (Visible)");

  // Make sure the light mode background is cream/white as requested
  // I already did: const bgColor = isLightMode ? '#FCFBF4' : COLORS.navy;
  
  fs.writeFileSync('src/app/components/ParticleBackground.tsx', code);
  console.log('ParticleBackground.tsx updated');
}

updateAppTsx();
updateParticleBackground();
