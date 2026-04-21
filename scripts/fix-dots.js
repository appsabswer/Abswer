import fs from 'fs';
import path from 'path';

const dir = 'src/content/blog';
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (file.endsWith('.')) {
        const oldPath = path.join(dir, file);
        const newPath = path.join(dir, file.replace(/\.$/, '.md'));
        console.log(`Renaming ${file} to ${path.basename(newPath)}`);
        fs.renameSync(oldPath, newPath);
    }
});
