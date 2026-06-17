const fs = require('fs');

let code = fs.readFileSync('src/app/App.tsx', 'utf8');

const oldPortalStart = `<div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto pr-2 pb-4">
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

const newPortal = `<div className="relative z-10 flex flex-col gap-6 overflow-y-auto pr-2 pb-4">
                {/* Delete Action */}
                <div className="flex justify-start">
                  <button 
                    onClick={() => setDeleteMode(!deleteMode)}
                    className={\`group \${deleteMode ? 'bg-red-500/30 border-red-500/60 text-white' : 'bg-red-500/10 text-red-400 border-red-500/30'} hover:bg-red-500/20 px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 border shadow-sm\`}
                  >
                    <X className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span>{deleteMode ? 'Exit Delete Mode' : 'Enter Delete Mode'}</span>
                  </button>
                </div>

                {/* Categorized Uploads */}
                {[
                  { title: "Personnel", items: ["Upload Images of ED", "UPLOAD SENIOR OFFICIALS IMAGES", "Upload Telephone Directory"] },
                  { title: "Media", items: ["Upload Sliding Images", "Upload Gallery Images", "Upload BPA Highlights"] },
                  { title: "Reports", items: ["Upload Monthly Production Plan", "Upload Reports and Manuals", "Upload Internal Orders", "Upload Annual Reports", "Upload Monthly Reports", "Upload DO Letters", "Upload BPA Reports"] },
                  { title: "Organization", items: ["Upload Organogram B&S Asset", "Upload Organogram SST", "Upload Organogram ST", "Upload BPA Misc"] },
                  { title: "Training", items: ["Upload BPA Trainings", "Upload Technical Sessions"] }
                ].map((category, idx) => (
                  <div key={idx} className="bg-[#0F2A44] p-5 rounded-xl border border-[#12314D] shadow-sm">
                    <h3 className="text-lg font-bold text-white mb-4 border-b border-[#12314D] pb-2 flex items-center gap-2">
                      <FolderUp className="w-5 h-5 text-[#00B8D9]" />
                      {category.title}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {category.items.map((label, i) => (
                        <button 
                          key={i}
                          onClick={() => {
                            setActiveUploadType(label);
                            setShowUploadModal(true);
                          }}
                          className="group bg-[#071B2E]/50 border-[#12314D] hover:bg-[#12314D] px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-3 border shadow-sm text-left"
                        >
                          <Upload className="w-4 h-4 text-[#00B8D9] shrink-0 opacity-70 group-hover:opacity-100 group-hover:-translate-y-0.5 transition-all" />
                          <span className="text-[#C7D4E2] group-hover:text-white line-clamp-2">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>`;

// Replace carefully. 
const oldPortalStripped = oldPortalStart.replace(/\s+/g, '');
const codeStripped = code.replace(/\s+/g, '');
if (codeStripped.includes(oldPortalStripped)) {
    // If exact match fails due to spaces, we can use a custom replace strategy or just hope the plain string replace works
}

// Since formatting might differ slightly, let's use indexOf to find the bounds
const startIdx = code.indexOf('<div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4');
const endIdx = code.indexOf('</div>', code.indexOf('))}  ', startIdx) > -1 ? code.indexOf('))}  ', startIdx) : code.indexOf('))} ', startIdx) + 4) + 6;

if (startIdx > -1) {
    // Find the exact end of the block
    const blockEnd = code.indexOf('</div>', code.indexOf('))}')) + 6; 
    
    // Actually, I'll just use a regex
    const regex = /<div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4[^]*?\}\)\]\.map\(\(btn, i\) => \([^]*?\)\)\}\n\s*<\/div>/;
    code = code.replace(regex, newPortal);
}

fs.writeFileSync('src/app/App.tsx', code);
console.log('Update Portal Grouped');
