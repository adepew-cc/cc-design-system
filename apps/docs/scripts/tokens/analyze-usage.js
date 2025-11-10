#!/usr/bin/env node

/**
 * Design Token Usage Analyzer
 * Scans the codebase to find where design tokens are being used
 * Generates impact analysis for measuring the effect of token changes
 *
 * Usage: node scripts/tokens/analyze-usage.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const TOKENS_DIR = path.join(__dirname, '../../../../design-tokens');
const TOKENS_FILE = path.join(TOKENS_DIR, 'tokens.json');
const TOKENS_DARK_FILE = path.join(TOKENS_DIR, 'tokens-dark.json');
const OUTPUT_FILE = path.join(__dirname, '../../_data/tokenUsage.json');

// Directories to scan (from repo root)
const REPO_ROOT = path.join(__dirname, '../../../..');
const SCAN_DIRS = [
  'apps/docs/**/*.{css,scss,js,jsx,ts,tsx,md,njk}',
  'packages/**/*.{css,scss,js,jsx,ts,tsx}',
  '!**/node_modules/**',
  '!**/_site/**',
  '!**/dist/**',
  '!**/build/**',
  '!**/coverage/**'
];

console.log('🔍 Analyzing design token usage...\n');

// Read token files
let tokens, tokensDark;
try {
  tokens = JSON.parse(fs.readFileSync(TOKENS_FILE, 'utf-8'));
  tokensDark = JSON.parse(fs.readFileSync(TOKENS_DARK_FILE, 'utf-8'));
} catch (err) {
  console.error('❌ Error reading token files:', err.message);
  process.exit(1);
}

/**
 * Collect all token variable names from token tree
 */
function collectTokenVariables(obj, path = [], prefix = '--mantine-', result = []) {
  if (!obj || typeof obj !== 'object') return result;

  // Skip metadata properties
  if (path.length > 0 && path[path.length - 1].startsWith('$')) {
    return result;
  }

  // If this is a token (has $value), generate CSS variable name
  if ('$value' in obj) {
    const cleanPath = path.filter(p => p !== 'primitive' && p !== 'semantic');
    const varName = `${prefix}${cleanPath.join('-')}`;
    result.push({
      variable: varName,
      tokenPath: path.join('.'),
      category: path[0] || 'unknown',
      type: obj.$type || null,
      description: obj.$description || ''
    });
    return result;
  }

  // Recurse into children
  for (const [key, value] of Object.entries(obj)) {
    if (!key.startsWith('$')) {
      collectTokenVariables(value, [...path, key], prefix, result);
    }
  }

  return result;
}

// Collect all token variables
console.log('📝 Collecting token variables...');
const lightTokenVars = collectTokenVariables(tokens);
const darkTokenVars = collectTokenVariables(tokensDark);
const allTokenVars = [...lightTokenVars, ...darkTokenVars];

// Also collect legacy aliases
const legacyAliases = [
  '--color-primary',
  '--color-text',
  '--color-text-secondary',
  '--color-background',
  '--color-background-alt',
  '--color-border',
  '--spacing-xs',
  '--spacing-sm',
  '--spacing-md',
  '--spacing-lg',
  '--spacing-xl',
  '--spacing-2xl',
  '--font-family',
  '--font-size-sm',
  '--font-size-base',
  '--font-size-lg',
  '--font-size-xl',
  '--font-size-2xl',
  '--font-size-3xl',
  '--font-size-4xl'
].map(v => ({
  variable: v,
  tokenPath: 'legacy',
  category: 'legacy',
  type: 'alias',
  description: 'Legacy compatibility alias'
}));

const allVariables = [...allTokenVars, ...legacyAliases];
console.log(`✅ Found ${allVariables.length} token variables (${lightTokenVars.length} light + ${darkTokenVars.length} dark + ${legacyAliases.length} legacy)`);

/**
 * Scan a file for token usage
 */
function scanFile(filePath, variables) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const usages = [];

  for (const varInfo of variables) {
    const { variable } = varInfo;

    // Match CSS variable usage: var(--mantine-color-blue-6)
    const cssVarRegex = new RegExp(`var\\(\\s*${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*(?:,.*?)?\\)`, 'g');
    const cssMatches = content.match(cssVarRegex) || [];

    // Match direct CSS property usage (in CSS files): --mantine-color-blue-6: value
    const directRegex = new RegExp(`${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`, 'g');
    const directMatches = content.match(directRegex) || [];

    const totalMatches = cssMatches.length + directMatches.length;

    if (totalMatches > 0) {
      usages.push({
        variable,
        tokenPath: varInfo.tokenPath,
        category: varInfo.category,
        count: totalMatches,
        contexts: {
          cssVar: cssMatches.length,
          directProperty: directMatches.length
        }
      });
    }
  }

  return usages;
}

/**
 * Scan all files in the codebase
 */
async function scanCodebase() {
  console.log('\n📂 Scanning codebase for token usage...');

  // Find all files to scan
  const files = await glob(SCAN_DIRS, {
    cwd: REPO_ROOT,
    absolute: true,
    ignore: ['**/node_modules/**', '**/_site/**', '**/dist/**']
  });

  console.log(`   Found ${files.length} files to analyze\n`);

  const usageByFile = {};
  const usageByToken = {};
  let totalUsages = 0;

  // Scan each file
  for (const file of files) {
    const relativePath = path.relative(REPO_ROOT, file);
    const usages = scanFile(file, allVariables);

    if (usages.length > 0) {
      usageByFile[relativePath] = usages;

      // Aggregate by token
      for (const usage of usages) {
        totalUsages += usage.count;

        if (!usageByToken[usage.variable]) {
          usageByToken[usage.variable] = {
            variable: usage.variable,
            tokenPath: usage.tokenPath,
            category: usage.category,
            totalCount: 0,
            files: []
          };
        }

        usageByToken[usage.variable].totalCount += usage.count;
        usageByToken[usage.variable].files.push({
          file: relativePath,
          count: usage.count,
          contexts: usage.contexts
        });
      }
    }
  }

  return { usageByFile, usageByToken, totalUsages, filesScanned: files.length };
}

// Run the analysis
const { usageByFile, usageByToken, totalUsages, filesScanned } = await scanCodebase();

// Calculate statistics
const tokensUsed = Object.keys(usageByToken).length;
const tokensUnused = allVariables.length - tokensUsed;
const filesWithTokens = Object.keys(usageByFile).length;

// Sort tokens by usage count
const topTokens = Object.values(usageByToken)
  .sort((a, b) => b.totalCount - a.totalCount)
  .slice(0, 20);

const unusedTokens = allVariables
  .filter(v => !usageByToken[v.variable])
  .map(v => ({
    variable: v.variable,
    tokenPath: v.tokenPath,
    category: v.category,
    description: v.description
  }));

// Group by category
const usageByCategory = {};
for (const [variable, data] of Object.entries(usageByToken)) {
  const category = data.category;
  if (!usageByCategory[category]) {
    usageByCategory[category] = {
      category,
      tokenCount: 0,
      usageCount: 0,
      tokens: []
    };
  }
  usageByCategory[category].tokenCount++;
  usageByCategory[category].usageCount += data.totalCount;
  usageByCategory[category].tokens.push(variable);
}

// Generate report
const report = {
  generated: new Date().toISOString(),
  summary: {
    totalTokens: allVariables.length,
    tokensUsed,
    tokensUnused,
    usagePercentage: ((tokensUsed / allVariables.length) * 100).toFixed(1),
    totalUsages,
    filesScanned,
    filesWithTokens,
    averageUsagesPerToken: (totalUsages / tokensUsed).toFixed(1)
  },
  topTokens,
  unusedTokens,
  usageByCategory,
  usageByFile,
  usageByToken
};

// Write report to file
console.log('💾 Generating usage report...\n');
const outputDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(report, null, 2), 'utf-8');

// Display summary
console.log('📊 Token Usage Summary:');
console.log(`   Total tokens: ${report.summary.totalTokens}`);
console.log(`   Tokens used: ${report.summary.tokensUsed} (${report.summary.usagePercentage}%)`);
console.log(`   Tokens unused: ${report.summary.tokensUnused}`);
console.log(`   Total usages: ${report.summary.totalUsages}`);
console.log(`   Files scanned: ${report.summary.filesScanned}`);
console.log(`   Files with tokens: ${report.summary.filesWithTokens}`);

console.log('\n🏆 Top 10 Most Used Tokens:');
topTokens.slice(0, 10).forEach((token, i) => {
  console.log(`   ${i + 1}. ${token.variable} (${token.totalCount} usages in ${token.files.length} files)`);
});

console.log('\n📂 Usage by Category:');
Object.values(usageByCategory)
  .sort((a, b) => b.usageCount - a.usageCount)
  .forEach(cat => {
    console.log(`   ${cat.category}: ${cat.tokenCount} tokens, ${cat.usageCount} usages`);
  });

if (unusedTokens.length > 0) {
  console.log(`\n⚠️  Warning: ${unusedTokens.length} tokens are not currently used in the codebase`);
  console.log('   Run with --show-unused to see the full list');
}

console.log(`\n✅ Usage report saved to: ${OUTPUT_FILE}`);
console.log('   This data can be used by the Token Impact Dashboard\n');

process.exit(0);
