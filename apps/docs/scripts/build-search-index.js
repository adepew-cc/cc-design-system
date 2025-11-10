#!/usr/bin/env node

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';
import { JSDOM } from 'jsdom';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Section mapping based on URL patterns
const SECTIONS = {
  '/brand-guidelines': 'Brand Guidelines',
  '/design-system': 'Design System',
  '/documentation': 'Documentation',
  '/resources': 'Resources',
  '/media-sales': 'Media & Sales',
  '/insights': 'Insights',
  '/careers': 'Careers',
  '/support': 'Support',
  '/roadmap': 'Roadmap'
};

/**
 * Detect section from URL path
 */
function detectSection(url) {
  for (const [pattern, section] of Object.entries(SECTIONS)) {
    if (url.startsWith(pattern)) {
      return section;
    }
  }
  return 'General';
}

/**
 * Extract text content from HTML, removing script/style tags
 */
function extractTextContent(dom) {
  const document = dom.window.document;

  // Remove script, style, nav, header, footer elements
  const elementsToRemove = document.querySelectorAll('script, style, nav, header, footer, .skip-search');
  elementsToRemove.forEach(el => el.remove());

  // Get main content area (prefer main element, fall back to body)
  const mainContent = document.querySelector('main') || document.querySelector('body');

  if (!mainContent) return '';

  // Get text content and clean it up
  let text = mainContent.textContent || '';

  // Remove excessive whitespace
  text = text.replace(/\s+/g, ' ').trim();

  return text;
}

/**
 * Process a single HTML file and extract search data
 */
async function processHtmlFile(filePath, siteDir) {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    const dom = new JSDOM(content);
    const document = dom.window.document;

    // Get title
    const titleEl = document.querySelector('title');
    let title = titleEl ? titleEl.textContent.trim() : '';

    // Fallback to h1 if no title
    if (!title) {
      const h1 = document.querySelector('h1');
      title = h1 ? h1.textContent.trim() : 'Untitled';
    }

    // Get description from meta tag
    const descriptionEl = document.querySelector('meta[name="description"]');
    const description = descriptionEl ? descriptionEl.getAttribute('content') : '';

    // Get URL path (relative to site root)
    const relativePath = path.relative(siteDir, filePath);
    let url = '/' + relativePath.replace(/index\.html$/, '').replace(/\.html$/, '');
    if (url.endsWith('/')) url = url.slice(0, -1);
    if (url === '') url = '/';

    // Extract text content
    const textContent = extractTextContent(dom);

    // Create excerpt (first 200 characters of content)
    const excerpt = textContent.slice(0, 200) + (textContent.length > 200 ? '...' : '');

    // Detect section
    const section = detectSection(url);

    // Get heading tags for better search context
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
      .map(h => h.textContent.trim())
      .filter(Boolean);

    return {
      title,
      description,
      url,
      section,
      excerpt,
      content: textContent.slice(0, 1000), // Limit content to 1000 chars for search
      headings: headings.slice(0, 5), // First 5 headings
      // Additional metadata for better search results
      keywords: [title, section, ...headings].join(' ').toLowerCase()
    };
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Build the search index
 */
async function buildSearchIndex() {
  const siteDir = path.join(__dirname, '..', '_site');
  const outputPath = path.join(siteDir, 'search-index.json');

  console.log('🔍 Building search index...\n');

  // Find all HTML files, excluding pagefind directory
  const htmlFiles = await glob('**/*.html', {
    cwd: siteDir,
    absolute: true,
    ignore: ['**/pagefind/**', '**/node_modules/**', '**/_islands/**']
  });

  console.log(`Found ${htmlFiles.length} HTML files to index\n`);

  // Process all files
  const indexEntries = [];
  let processed = 0;
  let skipped = 0;

  for (const filePath of htmlFiles) {
    const entry = await processHtmlFile(filePath, siteDir);
    if (entry) {
      indexEntries.push(entry);
      processed++;

      // Show progress every 10 files
      if (processed % 10 === 0) {
        console.log(`  Processed ${processed}/${htmlFiles.length} files...`);
      }
    } else {
      skipped++;
    }
  }

  // Write index to file
  await fs.writeFile(
    outputPath,
    JSON.stringify(indexEntries, null, 2),
    'utf-8'
  );

  console.log(`\n✅ Search index built successfully!`);
  console.log(`   Total entries: ${indexEntries.length}`);
  console.log(`   Processed: ${processed}`);
  console.log(`   Skipped: ${skipped}`);
  console.log(`   Output: ${outputPath}`);

  // Show section breakdown
  const sectionCounts = indexEntries.reduce((acc, entry) => {
    acc[entry.section] = (acc[entry.section] || 0) + 1;
    return acc;
  }, {});

  console.log('\n📊 Pages by section:');
  Object.entries(sectionCounts)
    .sort(([, a], [, b]) => b - a)
    .forEach(([section, count]) => {
      console.log(`   ${section}: ${count}`);
    });
}

// Run the builder
buildSearchIndex().catch(error => {
  console.error('❌ Error building search index:', error);
  process.exit(1);
});
