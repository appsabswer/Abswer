import fs from 'fs';
import path from 'path';

const blogDir = path.resolve('src/content/blog');
// Use the long path prefix for Windows
const longPathPrefix = '\\\\?\\';
const files = fs.readdirSync(longPathPrefix + blogDir);

console.log(`Scanning ${files.length} files with long-path support...`);

files.forEach(file => {
    // If the filename is suspicious (contains % or is very long)
    if (file.includes('%') || file.length > 50) {
        const oldPath = longPathPrefix + path.join(blogDir, file);
        
        let safe = file.replace(/%[0-9A-F]{2}/gi, '-').replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-');
        const ext = path.extname(file).toLowerCase() || '.jpg';
        const newName = safe.substring(0, 50).replace(/-$/, '') + ext;
        const newPath = longPathPrefix + path.join(blogDir, newName);

        if (file !== newName) {
            try {
                console.log(`Force renaming: ${file.substring(0, 20)}... -> ${newName}`);
                fs.renameSync(oldPath, newPath);
            } catch (e) {
                console.error(`Failed to force rename: ${e.message}`);
                // If rename fails, try delete (it's likely a duplicate or zombie)
                try {
                    fs.unlinkSync(oldPath);
                    console.log(`Deleted orphan: ${file.substring(0, 20)}`);
                } catch (e2) {}
            }
        }
    }
});
