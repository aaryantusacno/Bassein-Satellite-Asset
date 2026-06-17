const fs = require('fs');

let appPath = 'src/app/App.tsx';
let content = fs.readFileSync(appPath, 'utf8');

content = content.replace('<img src="/asset-images/1.jpg" alt="Sample Image 6"', '<img src="/asset-images/6.jpg" alt="Sample Image 6"');
content = content.replace('<img src="/asset-images/2.jpg" alt="Sample Image 7"', '<img src="/asset-images/7.jpg" alt="Sample Image 7"');
content = content.replace('<img src="/asset-images/3.jpg" alt="Sample Image 8"', '<img src="/asset-images/8.jpg" alt="Sample Image 8"');

fs.writeFileSync(appPath, content, 'utf8');
console.log('Update complete');
