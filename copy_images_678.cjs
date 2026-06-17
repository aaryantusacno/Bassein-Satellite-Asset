const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\b26a31d2-3a16-4885-8325-e6ba1c8c8558';
const destDir = 'public\\asset-images';

const filesToCopy = [
  { src: 'media__1781515860897.jpg', dest: '6.jpg' },
  { src: 'media__1781515867390.jpg', dest: '7.jpg' },
  { src: 'media__1781515872774.jpg', dest: '8.jpg' }
];

for (const file of filesToCopy) {
  const srcPath = path.join(srcDir, file.src);
  const destPath = path.join(destDir, file.dest);
  
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${file.src} to ${file.dest}`);
  } else {
    console.error(`File not found: ${srcPath}`);
  }
}
