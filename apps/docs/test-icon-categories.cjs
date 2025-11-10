// Test script to verify icon categories data
async function main() {
  const iconCategories = (await import('./_data/iconCategories.js')).default;

console.log('=== Icon Categories Test ===\n');

// Check the "all" category
const allIcons = iconCategories.getAllIcons();
console.log(`Total icons across all categories: ${allIcons.length}`);
console.log(`First 10 icons in "all":`, allIcons.slice(0, 10));
console.log('');

// Check each individual category
iconCategories.categories.forEach(cat => {
  console.log(`Category: ${cat.name} (${cat.id})`);
  console.log(`  Total icons: ${cat.icons.length}`);
  console.log(`  First 10 icons:`, cat.icons.slice(0, 10));
  console.log('');
});

// Check for duplicates in first 27 icons across categories
console.log('=== Checking for first 27 icon overlap ===\n');
const categories = ['navigation', 'actions', 'communication'];
const first27Sets = {};

categories.forEach(catId => {
  const cat = iconCategories.categories.find(c => c.id === catId);
  if (cat) {
    first27Sets[catId] = cat.icons.slice(0, 27);
  }
});

// Compare navigation vs actions
const navFirst27 = first27Sets['navigation'] || [];
const actionsFirst27 = first27Sets['actions'] || [];
const overlap = navFirst27.filter(icon => actionsFirst27.includes(icon));
console.log(`Overlap between Navigation and Actions first 27:`, overlap.length, 'icons');
if (overlap.length > 0) {
  console.log(`Overlapping icons:`, overlap);
}
}

main().catch(console.error);
