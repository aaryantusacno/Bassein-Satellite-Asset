const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { SCHEMA_MAPPING } = require('../utils/mapping');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const schemaKey = req.params.schemaKey;
        let folderName = 'misc';
        
        if (schemaKey && SCHEMA_MAPPING[schemaKey]) {
            folderName = SCHEMA_MAPPING[schemaKey].folder;
        }
        
        const dest = path.join(__dirname, '../uploads', folderName);
        if (!fs.existsSync(dest)){
            fs.mkdirSync(dest, { recursive: true });
        }
        cb(null, dest);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

module.exports = upload;
