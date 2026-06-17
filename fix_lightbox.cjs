const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// Add Download to lucide-react imports
if (!code.includes('Download,')) {
    code = code.replace(/import \{ ChevronDown/, 'import { Download, ChevronDown');
}

// Update the Lightbox rendering
const oldLightbox = `<img 
              src={lightboxGroup ? lightboxGroup[lightboxIndex] : lightboxImage!} 
              alt="Fullscreen Gallery" 
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            />`;

const newLightbox = `{(() => {
              const currentSrc = lightboxGroup ? lightboxGroup[lightboxIndex] : lightboxImage!;
              const isDocument = currentSrc.match(/\\.(pdf|doc|docx|xls|xlsx|ppt|pptx|txt)$/i);
              
              return (
                <>
                  <a 
                    href={currentSrc} 
                    download 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-6 right-20 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50 flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                    title="Download File"
                  >
                    <Download className="w-6 h-6" />
                  </a>

                  {isDocument ? (
                    <iframe 
                      src={currentSrc}
                      title="Document Viewer"
                      className="w-[90vw] h-[85vh] rounded-xl shadow-2xl border border-white/20 bg-white"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <img 
                      src={currentSrc} 
                      alt="Fullscreen Viewer" 
                      className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/20"
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}
                </>
              );
            })()}`;

code = code.replace(oldLightbox, newLightbox);

fs.writeFileSync('src/app/App.tsx', code);
console.log('Lightbox Modal updated successfully');
