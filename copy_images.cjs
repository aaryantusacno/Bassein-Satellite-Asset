const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\b26a31d2-3a16-4885-8325-e6ba1c8c8558';
const destDir = 'public\\asset-images';

const filesToCopy = [
  { src: 'media__1781515479895.jpg', dest: '1.jpg' },
  { src: 'media__1781515479928.jpg', dest: '2.jpg' },
  { src: 'media__1781515504966.jpg', dest: '3.jpg' },
  { src: 'media__1781515510140.jpg', dest: '4.jpg' },
  { src: 'media__1781515516154.jpg', dest: '5.jpg' }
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
