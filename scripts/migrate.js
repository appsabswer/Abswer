import fs from 'fs';
import path from 'path';
import { XMLParser } from 'fast-xml-parser';
import TurndownService from 'turndown';

const BLOGGER_XML_PATH = 'Blogger/Blogs/Abswer.com - The Largest e-Learning Platform/feed.atom';
const OUTPUT_DIR = 'src/content/blog';

const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced'
});

// Preserve tables and specific HTML elements often used in educational blogs
turndownService.keep(['table', 'tbody', 'tr', 'td', 'th', 'center', 'ins', 'script', 'iframe']);

async function migrate() {
  console.log('Reading Blogger feed...');
  const xmlData = fs.readFileSync(BLOGGER_XML_PATH, 'utf-8');

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '',
  });

  const jsonObj = parser.parse(xmlData);
  const entries = jsonObj.feed.entry;

  if (!entries) {
    console.error('No entries found in feed.');
    return;
  }

  console.log(`Found ${entries.length} entries. Starting conversion...`);

  for (const entry of entries) {
    // Only process POST types, ignore TEMPLATE or SETTINGS entries if they exist
    const type = entry['blogger:type'];
    const status = entry['blogger:status'];
    if (type !== 'POST' || status === 'DRAFT') continue;

    const title = entry.title || 'Untitled Post';
    const published = entry.published;
    const description = entry['blogger:metaDescription'] || '';
    const contentHtml = entry.content?.['#text'] || entry.content || '';
    
    // SEO Slug Logic: Extract from blogger:filename
    // Original format: /2023/11/dakhil-exam-routine.html
    // We will keep the full path or parts of it as per Astro config.
    // Astro handles slugs in collections. We will use the filename as the slug.
    let pathName = entry['blogger:filename'];
    if (!pathName) {
      // Fallback if filename is missing (using title)
      const slugify = (text) => text.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '').replace(/--+/g, '-');
      pathName = `/${new Date(published).getFullYear()}/${(new Date(published).getMonth() + 1).toString().padStart(2, '0')}/${slugify(title)}.html`;
    }

    // Prepare content
    const markdownContent = turndownService.turndown(contentHtml);

    // Frontmatter
    const categories = Array.isArray(entry.category) 
      ? entry.category.map(c => c.term) 
      : (entry.category ? [entry.category.term] : []);

    const frontmatter = [
      '---',
      `title: "${title.replace(/"/g, '\\"')}"`,
      `description: "${description.replace(/"/g, '\\"')}"`,
      `pubDate: ${published}`,
      `tags: [${categories.map(c => `"${c}"`).join(', ')}]`,
      `slug: "${pathName.replace('.html', '')}"`,
      '---',
      '',
    ].join('\n');

    const fullContent = frontmatter + markdownContent;

    // File naming: we can use a flattened name for the physical file
    // but the 'slug' frontmatter will control the URL in Astro if we use it.
    const fileName = pathName.replace(/\//g, '-').replace('.html', '') + '.md';
    const cleanFileName = fileName.startsWith('-') ? fileName.substring(1) : fileName;

    fs.writeFileSync(path.join(OUTPUT_DIR, cleanFileName), fullContent);
  }

  console.log('Migration complete!');
}

migrate().catch(console.error);
