// Verification test for icon ordering fix
const TablerIcons = require('@clearcompany/clearco-ui/icons');
const iconCategories = require('./_data/iconCategories.js');

// Get first 30 curated icons
const curatedIcons = iconCategories.getAllIcons();
console.log('First 30 Curated Icons:');
console.log(curatedIcons.slice(0, 30).join(', '));
console.log('');

// Get first 30 alphabetically sorted Tabler icons
const allIcons = Object.keys(TablerIcons)
  .filter(key => key.startsWith('Icon'))
  .sort();

console.log('First 30 Alphabetically Sorted All Icons:');
console.log(allIcons.slice(0, 30).join(', '));
console.log('');

// Compare first 27 icons
const first27Match = curatedIcons.slice(0, 27).every((icon, i) => icon === allIcons[i]);
console.log(`First 27 icons match: ${first27Match}`);

if (!first27Match) {
  console.log('\n✅ FIX VERIFIED: Icons are now different between modes!');

  // Show specific differences
  console.log('\nFirst 10 icons comparison:');
  for (let i = 0; i < 10; i++) {
    const match = curatedIcons[i] === allIcons[i] ? '  ' : '❌';
    console.log(`${match} Curated[${i}]: ${curatedIcons[i]}`);
    console.log(`${match} All[${i}]:     ${allIcons[i]}`);
  }
} else {
  console.log('\n⚠️  WARNING: First 27 icons still match - bug may not be fixed');
}
