const fs = require('fs');
const path = require('path');

const dir = 'public/asset-images';
const file1 = path.join(dir, '1.jpg');
const file2 = path.join(dir, '2.jpg');
const temp = path.join(dir, 'temp.jpg');

if (fs.existsSync(file1) && fs.existsSync(file2)) {
  fs.renameSync(file1, temp);
  fs.renameSync(file2, file1);
  fs.renameSync(temp, file2);
  console.log('Interchanged image 1 and 2.');
} else {
  console.log('Images not found.');
}
