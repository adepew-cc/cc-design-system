/**
 * Component Navigation Auto-Generator
 *
 * Generates navigation structure for design system components based on page frontmatter.
 * Reads all markdown files in pages/design-system/ and organizes them by category.
 *
 * This enables Decap CMS users to manage navigation by editing page frontmatter instead of
 * manually editing JavaScript files.
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default function() {
  const pagesDir = path.join(__dirname, '../pages/design-system');
  const componentPages = [];

  // Read all markdown files in design-system directory
  try {
    const files = fs.readdirSync(pagesDir).filter(file => file.endsWith('.md'));

    files.forEach(file => {
      const filePath = path.join(pagesDir, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);

      // Only include pages that have a category (component pages)
      if (data.category && data.componentType) {
        componentPages.push({
          id: data.componentType || file.replace('.md', ''),
          label: data.navLabel || data.title,
          href: data.permalink || `/design-system/${file.replace('.md', '')}/`,
          category: data.category,
          navOrder: data.navOrder || 100,
          title: data.title,
          description: data.description,
          tags: data.tags || []
        });
      }
    });
  } catch (error) {
    console.warn('[Component Navigation] Error reading design-system pages:', error.message);
    return { categories: [], components: [] };
  }

  // Group components by category
  const categories = {};
  const categoryOrder = {
    'Form': 1,
    'Feedback': 2,
    'Data Display': 3,
    'Navigation': 4,
    'Overlay': 5,
    'Overview': 6,
    'Guidelines': 7
  };

  componentPages.forEach(page => {
    if (!categories[page.category]) {
      categories[page.category] = {
        id: page.category.toLowerCase().replace(/\s+/g, '-'),
        label: page.category,
        order: categoryOrder[page.category] || 99,
        children: []
      };
    }

    categories[page.category].children.push({
      id: page.id,
      label: page.label,
      href: page.href,
      navOrder: page.navOrder
    });
  });

  // Sort children within each category by navOrder
  Object.values(categories).forEach(category => {
    category.children.sort((a, b) => {
      if (a.navOrder !== b.navOrder) {
        return a.navOrder - b.navOrder;
      }
      // If navOrder is the same, sort alphabetically by label
      return a.label.localeCompare(b.label);
    });
  });

  // Convert to array and sort by category order
  const categoriesArray = Object.values(categories).sort((a, b) => a.order - b.order);

  // Build the navigation structure for Components section
  const componentsNavigation = {
    id: 'components',
    label: 'Components',
    href: '/design-system/components/',
    children: categoriesArray.map(cat => ({
      id: cat.id,
      label: cat.label,
      href: `/design-system/components/#${cat.id}`,
      children: cat.children
    }))
  };

  return {
    // Return both the structured navigation and raw data
    navigation: componentsNavigation,
    categories: categoriesArray,
    components: componentPages,
    // Flattened list for search/filtering
    allComponents: componentPages.sort((a, b) => a.label.localeCompare(b.label))
  };
}
