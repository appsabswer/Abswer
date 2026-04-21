import fs from 'fs';
import path from 'path';

const BLOG_DIR = 'src/content/blog';

const files = fs.readdirSync(BLOG_DIR);

files.forEach(file => {
    // Normalize filenames: remove URL encoding and spaces
    if (file.includes('%') || file.includes(' ') || file.includes('(') || file.includes(')')) {
        const ext = path.extname(file);
        const name = path.basename(file, ext);
        const cleanName = name.replace(/%[0-9A-F]{2}/g, '').replace(/[^a-zA-Z0-9-]/g, '-').replace(/-+/g, '-');
        const newFile = cleanName + ext;
        
        const oldPath = path.join(BLOG_DIR, file);
        const newPath = path.join(BLOG_DIR, newFile);
        
        if (oldPath !== newPath) {
            console.log(`Renaming ${file} -> ${newFile}`);
            fs.renameSync(oldPath, newPath);
        }
    }
});

// Update frontmatter to match clean names
const mdFiles = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md'));
mdFiles.forEach(file => {
    const filePath = path.join(BLOG_DIR, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    const imageMatch = content.match(/image: "\.\/([^"]+)"/);
    if (imageMatch) {
        const currentImg = imageMatch[1];
        const ext = path.extname(currentImg);
        const name = path.basename(currentImg, ext);
        const cleanImg = name.replace(/%[0-9A-F]{2}/g, '').replace(/[^a-zA-Z0-9-]/g, '-').replace(/-+/g, '-') + ext;
        
        if (currentImg !== cleanImg) {
            content = content.replace(`image: "./${currentImg}"`, `image: "./${cleanImg}"`);
            fs.writeFileSync(filePath, content);
        }
    }
});

console.log('Normalization complete!');
