import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';

const BLOG_DIR = 'src/content/blog';
const ASSETS_DIR = 'src/assets/blog';
const CONCURRENCY_LIMIT = 10;

if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

async function downloadImage(url, dest) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
    const fileStream = fs.createWriteStream(dest);
    await pipeline(response.body, fileStream);
    return true;
  } catch (err) {
    // console.error(`Error downloading ${url}: ${err.message}`);
    return false;
  }
}

async function processBatch(files) {
  await Promise.all(files.map(async (file) => {
    const filePath = path.join(BLOG_DIR, file);
    let content = fs.readFileSync(filePath, 'utf-8');

    // Skip if already has image frontmatter
    if (content.includes('\nimage: "')) return;

    const imgRegex = /<img[^>]+src="([^">]+)"|!\[[^\]]*\]\(([^)]+)\)/i;
    const match = content.match(imgRegex);
    const imageUrl = match ? (match[1] || match[2]) : null;

    if (imageUrl && !imageUrl.startsWith('..')) {
      const cleanUrl = imageUrl.startsWith('//') ? 'https:' + imageUrl : imageUrl;
      
      try {
        const urlObj = new URL(cleanUrl);
        const ext = path.extname(urlObj.pathname) || '.png';
        const safeName = file.replace('.md', '') + ext;
        const destPath = path.join(ASSETS_DIR, safeName);
        const relativePath = `../../assets/blog/${safeName}`;

        const success = await downloadImage(cleanUrl, destPath);

        if (success) {
          content = content.replace('---', `---\nimage: "${relativePath}"`);
          fs.writeFileSync(filePath, content);
          process.stdout.write('.');
        }
      } catch (e) {
        // Invalid URL probably
      }
    }
  }));
}

async function processPosts() {
  const allFiles = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md'));
  console.log(`Processing ${allFiles.length} posts for images (Concurrency: ${CONCURRENCY_LIMIT})...`);

  for (let i = 0; i < allFiles.length; i += CONCURRENCY_LIMIT) {
    const batch = allFiles.slice(i, i + CONCURRENCY_LIMIT);
    await processBatch(batch);
  }

  console.log('\nImage migration complete!');
}

processPosts().catch(console.error);
