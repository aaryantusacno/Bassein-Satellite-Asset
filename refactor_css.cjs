const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// Strip Glassmorphism and apply Enterprise Solid Panels
code = code.replace(/bg-[a-z]+-500\/10 backdrop-blur-\[18px\] rounded-3xl border border-[a-z]+-500\/20 shadow-\[0_8px_32px_rgba\([\d,]+,0\.12\)\]/g, 'bg-[#0F2A44] rounded-xl border border-[#12314D] shadow-sm');

// Remove hover borders that rely on colorful glow
code = code.replace(/hover:border-[a-z]+-500\/30/g, 'hover:border-[#00B8D9]/50');

// Typography Colors
// Keep primary text white, but mute secondary texts and standardize icons
// text-white -> text-[#FFFFFF] (optional, standard tailwind text-white is already fine, I will just leave text-white alone)
code = code.replace(/text-[a-z]+-200/g, 'text-[#C7D4E2]');
code = code.replace(/text-[a-z]+-400/g, 'text-[#00B8D9]'); // convert any accent text to cyan

// Update base app bg just in case
code = code.replace(/bg-black text-white/g, 'bg-[#071B2E] text-white');

// Fix production colors specifically
code = code.replace(/bg-cyan-500\/20/g, 'bg-[#00B8D9]/20'); // Oil
code = code.replace(/text-cyan-300/g, 'text-[#00B8D9]');

code = code.replace(/bg-green-500\/20/g, 'bg-[#00A651]/20'); // Gas
code = code.replace(/text-green-300/g, 'text-[#00A651]');

code = code.replace(/bg-orange-500\/20/g, 'bg-[#FFB300]/20'); // Condensate
code = code.replace(/text-orange-300/g, 'text-[#FFB300]');

code = code.replace(/bg-blue-500\/20/g, 'bg-[#4A90E2]/20'); // Water
code = code.replace(/text-blue-300/g, 'text-[#4A90E2]');

// Fix border colors inside panels
code = code.replace(/border-white\/20/g, 'border-[#12314D]');
code = code.replace(/border-white\/10/g, 'border-[#12314D]');

fs.writeFileSync('src/app/App.tsx', code);
console.log('CSS Refactored');
