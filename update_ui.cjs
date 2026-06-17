const fs = require('fs');

let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// 1. Better font for headers and dark colors
// We'll import Outfit in index.css, and here we replace header bg logic
const headerRegex = /bg-([a-z]+)-500\/20 px-6 py-4 -mx-6 -mt-6/g;
appTsx = appTsx.replace(headerRegex, (match, color) => {
  return `bg-${color}-900/90 px-6 py-4 -mx-6 -mt-6 font-['Outfit']`;
});

// Update the Top Stories header similarly
appTsx = appTsx.replace(
  /bg-emerald-500\/20 px-6 py-4 -mx-6 -mt-6 rounded-t-\[1\.35rem\]/g,
  `bg-emerald-900/90 px-6 py-4 -mx-6 -mt-6 rounded-t-[1.35rem] font-['Outfit']`
);

// Add state for gallery slide
if (!appTsx.includes('const [gallerySlide,')) {
  appTsx = appTsx.replace(
    /const \[technicalSlide, setTechnicalSlide\] = useState\(0\);/,
    `const [technicalSlide, setTechnicalSlide] = useState(0);\n  const [gallerySlide, setGallerySlide] = useState(0);`
  );
}

// Add effect for gallery slide
if (!appTsx.includes('setGallerySlide((prev)')) {
  appTsx = appTsx.replace(
    /useEffect\(\(\) => \{\n    if \(isLoading\) return;\n    const timer = setInterval\(\(\) => \{\n      setTechnicalSlide\(\(prev\) => \(prev \+ 1\) % technicalSessions\.length\);\n    \}, 5000\);\n    return \(\) => clearInterval\(timer\);\n  \}, \[technicalSessions\.length, isLoading\]\);/,
    `useEffect(() => {
    if (isLoading) return;
    const timer = setInterval(() => {
      setTechnicalSlide((prev) => (prev + 1) % technicalSessions.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [technicalSessions.length, isLoading]);

  useEffect(() => {
    if (isLoading || galleryImages.length === 0) return;
    const timer = setInterval(() => {
      setGallerySlide((prev) => (prev + 2 >= galleryImages.length) ? 0 : prev + 2);
    }, 5000);
    return () => clearInterval(timer);
  }, [galleryImages.length, isLoading]);`
  );
}

// Update Gallery container
appTsx = appTsx.replace(
  /<div className="grid grid-cols-3 grid-rows-2 gap-4 flex-1">\s*\{galleryImages\.slice\(0, 6\)\.map\(\(eventGroup, index\) => \(/g,
  `<div className="grid grid-cols-2 gap-4 flex-1">
                {galleryImages.slice(gallerySlide, gallerySlide + 2).map((eventGroup, index) => (`
);

// Make thumbnails bigger
appTsx = appTsx.replace(
  /className="relative rounded-2xl overflow-hidden border border-white\/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-sm group"/g,
  `className="relative rounded-2xl overflow-hidden border border-white/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-sm group h-64"`
);

// 2. Production Details Cards Colors
appTsx = appTsx.replace(
  /<div className="bg-white\/5 hover:bg-white\/10 transition-colors rounded-2xl p-4 text-center border border-white\/20 group">\s*<Droplets/g,
  `<div className="bg-orange-500/20 hover:bg-orange-500/30 transition-colors rounded-2xl p-4 text-center border border-white/20 group">\n                      <Droplets`
);
appTsx = appTsx.replace(
  /<div className="bg-white\/5 hover:bg-white\/10 transition-colors rounded-2xl p-4 text-center border border-white\/20 group">\s*<Flame/g,
  `<div className="bg-blue-500/20 hover:bg-blue-500/30 transition-colors rounded-2xl p-4 text-center border border-white/20 group">\n                      <Flame`
);
appTsx = appTsx.replace(
  /<div className="bg-white\/5 hover:bg-white\/10 transition-colors rounded-2xl p-4 text-center border border-white\/20 group">\s*<CloudRain/g,
  `<div className="bg-cyan-500/20 hover:bg-cyan-500/30 transition-colors rounded-2xl p-4 text-center border border-white/20 group">\n                      <CloudRain`
);
appTsx = appTsx.replace(
  /<div className="bg-white\/5 hover:bg-white\/10 transition-colors rounded-2xl p-4 text-center border border-white\/20 group">\s*<Gauge/g,
  `<div className="bg-indigo-500/20 hover:bg-indigo-500/30 transition-colors rounded-2xl p-4 text-center border border-white/20 group">\n                      <Gauge`
);


// 3. Add PANNA-MUKTA and TAPTI to Chart Data
appTsx = appTsx.replace(
  /{ name: 'B-193', oil: 1100, gas: 340, cond: 130, water: 1800 },\n\s*{ name: 'D-1', oil: 690, gas: 150, cond: 90, water: 1300 },/g,
  `{ name: 'B-193', oil: 1100, gas: 340, cond: 130, water: 1800 },
          { name: 'D-1', oil: 690, gas: 150, cond: 90, water: 1300 },
          { name: 'PANNA-MUKTA', oil: 850, gas: 210, cond: 110, water: 1500 },
          { name: 'TAPTI', oil: 500, gas: 120, cond: 80, water: 900 },`
);
appTsx = appTsx.replace(
  /{ name: 'B-193', oil: 1050, gas: 320, cond: 125, water: 1700 },\n\s*{ name: 'D-1', oil: 650, gas: 140, cond: 85, water: 1200 },/g,
  `{ name: 'B-193', oil: 1050, gas: 320, cond: 125, water: 1700 },
          { name: 'D-1', oil: 650, gas: 140, cond: 85, water: 1200 },
          { name: 'PANNA-MUKTA', oil: 800, gas: 200, cond: 100, water: 1400 },
          { name: 'TAPTI', oil: 450, gas: 110, cond: 70, water: 850 },`
);


// Adjust grid for more items (make it scrollable)
appTsx = appTsx.replace(
  /<div className="flex-1 w-full h-full grid grid-cols-2 gap-4">/g,
  `<div className="flex-1 w-full h-full grid grid-cols-2 gap-4 overflow-y-auto pr-2 pb-2">`
);

// Make Field Wise Production text colors clear and specific
appTsx = appTsx.replace(/<span className="text-white font-semibold mr-1">/g, `<span className="font-semibold mr-1 text-white">`);
appTsx = appTsx.replace(
  /<p className="text-blue-200">Oil: <span className="font-semibold mr-1 text-white">/g,
  `<p className="text-orange-400 font-bold">Oil: <span className="font-semibold mr-1 text-white">`
);
appTsx = appTsx.replace(
  /<p className="text-blue-200">Gas: <span className="font-semibold mr-1 text-white">/g,
  `<p className="text-blue-400 font-bold">Gas: <span className="font-semibold mr-1 text-white">`
);
appTsx = appTsx.replace(
  /<p className="text-blue-200">Cond: <span className="font-semibold mr-1 text-white">/g,
  `<p className="text-cyan-400 font-bold">Cond: <span className="font-semibold mr-1 text-white">`
);
appTsx = appTsx.replace(
  /<p className="text-blue-200">Water: <span className="font-semibold mr-1 text-white">/g,
  `<p className="text-indigo-400 font-bold">Water: <span className="font-semibold mr-1 text-white">`
);


// 4. Quick Access / Info Panel bold colors
// QuickButton
appTsx = appTsx.replace(
  /className="flex flex-col items-center justify-center p-4 bg-white\/5 rounded-2xl hover:bg-white\/10 border border-white\/20 transition-all group"/g,
  `className="flex flex-col items-center justify-center p-4 bg-blue-600/40 rounded-2xl hover:bg-blue-500/60 border border-white/20 transition-all group font-bold shadow-md"`
);

// InfoButton
appTsx = appTsx.replace(
  /className="flex items-center gap-3 bg-white\/5 hover:bg-white\/10 rounded-2xl p-4 border border-white\/20 transition-colors group cursor-pointer"/g,
  `className="flex items-center gap-3 bg-purple-600/40 hover:bg-purple-500/60 rounded-2xl p-4 border border-white/20 transition-colors group cursor-pointer font-bold shadow-md"`
);


// 5. Birthdays logic
appTsx = appTsx.replace(
  /<h3 className="text-lg font-bold mb-4 border-b-2 border-pink-500\/40 text-white bg-pink-900\/90 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl font-\['Outfit'\]">Birthdays On May-29<\/h3>/g,
  `<h3 className="text-lg font-bold mb-4 border-b-2 border-pink-500/40 text-white bg-pink-900/90 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl font-['Outfit']">Birthdays On {new Date().toLocaleDateString('default', { month: 'long', day: 'numeric' })}</h3>`
);

// Give different bold colors to birthdays names
appTsx = appTsx.replace(
  /<p className="font-semibold text-sm text-white">\{person\.name\}<\/p>/g,
  `<p className="font-black text-sm text-pink-400">{person.name}</p>`
);

// 6. Update Calendar Events
appTsx = appTsx.replace(
  /29: "Birthdays: May 29"/g,
  `[new Date().getDate()]: "Birthdays: " + new Date().toLocaleDateString('default', { month: 'long', day: 'numeric' })`
);


fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('App.tsx updated');

// Update index.css
let indexCss = fs.readFileSync('src/index.css', 'utf8');
if (!indexCss.includes('Outfit:wght')) {
  indexCss = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&display=swap');\n` + indexCss;
  fs.writeFileSync('src/index.css', indexCss);
  console.log('index.css updated');
}
