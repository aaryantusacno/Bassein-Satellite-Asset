const fs = require('fs');

let appPath = 'src/app/App.tsx';
let content = fs.readFileSync(appPath, 'utf8');

// Add the state
if (!content.includes('isContactModalOpen')) {
  content = content.replace(
    'const [isAssetInfoModalOpen, setIsAssetInfoModalOpen] = useState(false);',
    'const [isAssetInfoModalOpen, setIsAssetInfoModalOpen] = useState(false);\n  const [isContactModalOpen, setIsContactModalOpen] = useState(false);'
  );
}

// Update the footer text
content = content.replace(
  '<p className="mt-2 text-slate-400">Designed for internal enterprise usage.</p>',
  '<button onClick={() => setIsContactModalOpen(true)} className="mt-2 text-slate-400 hover:text-white transition-colors cursor-pointer">Contact Information</button>'
);

// Add the modal
const contactModalJSX = `
      {isContactModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                Contact Information
              </h3>
              <button onClick={() => setIsContactModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 text-slate-300 space-y-6">
              <p className="text-sm md:text-base leading-relaxed text-center">
                For Uploading any Contents on this Portal and Suggestions Please Contact
              </p>
              
              <div className="h-px w-full bg-white/10 my-4"></div>

              <p className="text-sm md:text-base leading-relaxed text-center">
                For any Technical Issue regarding this Portal Please Contact
              </p>

              <div className="text-center space-y-1 bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-white always-white">Mr. Neeraj Kumar</p>
                <p className="text-slate-400">Programming Officer</p>
                <p className="text-blue-400 hover:text-blue-300 transition-colors">
                  <a href="mailto:Kumar4_Neeraj@ongc.co.in">Kumar4_Neeraj@ongc.co.in</a>
                </p>
                <p className="text-slate-300">9410396692</p>
              </div>
            </div>
          </div>
        </div>
      )}
`;

if (!content.includes('isContactModalOpen && (')) {
  content = content.replace(
    '{isLoginModalOpen && (',
    contactModalJSX + '\n      {isLoginModalOpen && ('
  );
}

fs.writeFileSync(appPath, content, 'utf8');
console.log('Update complete');
