import fs from 'fs';
import path from 'path';

const BLOG_DIR = 'src/content/blog';
const ASSETS_DIR = 'src/assets/blog';

// 1. Move all files from assets to blog dir
if (fs.existsSync(ASSETS_DIR)) {
    const files = fs.readdirSync(ASSETS_DIR);
    console.log(`Moving ${files.length} images to ${BLOG_DIR}...`);
    files.forEach(file => {
        const src = path.join(ASSETS_DIR, file);
        const dest = path.join(BLOG_DIR, file);
        try {
            fs.renameSync(src, dest);
        } catch (e) {
            // maybe already moved or same name
        }
    });
}

// 2. Update MD frontmatter to use "./" style links
const mdFiles = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md'));
console.log(`Updating frontmatter for ${mdFiles.length} posts...`);

mdFiles.forEach(file => {
    const filePath = path.join(BLOG_DIR, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Replace "../../assets/blog/" with "./"
    if (content.includes('../../assets/blog/')) {
        content = content.replace(/\.\.\/\.\.\/assets\/blog\//g, './');
        fs.writeFileSync(filePath, content);
    }
});

console.log('Cleanup complete!');
