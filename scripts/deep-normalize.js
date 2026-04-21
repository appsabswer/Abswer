import fs from 'fs';
import path from 'path';

const blogDir = 'src/content/blog';

function superSafeName(name) {
    const ext = path.extname(name).toLowerCase();
    const base = path.basename(name, ext);
    
    // Nuclear option: replace everything non-alphanumeric with a dash
    let clean = base.replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
    
    if (!clean) clean = 'asset-' + Math.random().toString(36).substring(7);
    return clean + ext;
}

const files = fs.readdirSync(blogDir);
console.log(`Deep cleaning ${files.length} files...`);

const renameMap = new Map();

files.forEach(file => {
    const oldPath = path.join(blogDir, file);
    const newFileName = superSafeName(file);
    const newPath = path.join(blogDir, newFileName);

    if (file !== newFileName) {
        let finalPath = newPath;
        let counter = 1;
        while (fs.existsSync(finalPath)) {
            const ext = path.extname(newFileName);
            const base = path.basename(newFileName, ext);
            finalPath = path.join(blogDir, `${base}-${counter}${ext}`);
            counter++;
        }
        try {
            fs.renameSync(oldPath, finalPath);
            console.log(`Cleaned: ${file.substring(0, 30)}... -> ${path.basename(finalPath)}`);
            renameMap.set(file, path.basename(finalPath));
        } catch (e) {
            console.error(`Failed to rename ${file}: ${e.message}`);
        }
    }
});

// Update frontmatter
const mdFiles = fs.readdirSync(blogDir).filter(f => f.endsWith('.md'));
mdFiles.forEach(file => {
    const filePath = path.join(blogDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    let changed = false;

    // The image path might be ./... or it might be raw string
    const imageMatch = content.match(/image: "\.\/([^"]+)"/);
    if (imageMatch) {
        const oldImg = imageMatch[1];
        const newImg = renameMap.get(oldImg);
        if (newImg) {
            content = content.replace(`image: "./${oldImg}"`, `image: "./${newImg}"`);
            changed = true;
        }
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
    }
});

console.log('Super Clean normalization complete!');
