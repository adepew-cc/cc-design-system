#!/usr/bin/env node

/**
 * Design Tokens Compiler
 * Transforms DTCG-compliant JSON tokens into CSS custom properties
 *
 * Usage: node scripts/tokens/build-tokens.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const TOKENS_DIR = path.join(__dirname, '../../../../design-tokens');
const TOKENS_FILE = path.join(TOKENS_DIR, 'tokens.json');
const TOKENS_DARK_FILE = path.join(TOKENS_DIR, 'tokens-dark.json');
const OUTPUT_FILE = path.join(__dirname, '../../public/css/tokens.css');

console.log('🎨 Building design tokens...\n');

// Read token files
const tokens = JSON.parse(fs.readFileSync(TOKENS_FILE, 'utf-8'));
const tokensDark = JSON.parse(fs.readFileSync(TOKENS_DARK_FILE, 'utf-8'));

/**
 * Resolve token aliases (e.g., "{color.primitive.blue.6}" -> "#228be6")
 */
function resolveAlias(value, tokensObj) {
  if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
    const path = value.slice(1, -1).split('.');
    let current = tokensObj;

    for (const part of path) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        console.warn(`⚠️  Warning: Could not resolve alias "${value}"`);
        return value;
      }
    }

    // If we found a token object with $value, return it
    if (current && typeof current === 'object' && '$value' in current) {
      return resolveAlias(current.$value, tokensObj);
    }

    return current;
  }

  return value;
}

/**
 * Convert camelCase to kebab-case
 */
function camelToKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Convert token path to CSS variable name (Mantine-compliant)
 * e.g., ["color", "primitive", "blue", "6"] -> "--mantine-color-blue-6"
 * e.g., ["typography", "fontFamily", "body"] -> "--mantine-font-family"
 * e.g., ["typography", "fontSize", "md"] -> "--mantine-font-size-md"
 */
function tokenPathToCssVar(path) {
  // Remove "primitive" and "semantic" from path for cleaner variable names
  let cleanPath = path.filter(p => p !== 'primitive' && p !== 'semantic');

  // Handle typography tokens specially to match Mantine naming convention
  // Mantine uses: --mantine-font-family, --mantine-font-size-md, etc.
  // NOT: --mantine-typography-fontFamily-body
  if (cleanPath[0] === 'typography') {
    const category = cleanPath[1]; // fontFamily, fontSize, fontWeight, lineHeight
    const name = cleanPath.slice(2); // body, md, bold, etc.

    // Special handling for each typography category
    if (category === 'fontFamily') {
      if (name.length === 0 || name[0] === 'body') {
        return '--mantine-font-family';
      } else if (name[0] === 'heading') {
        return '--mantine-font-family-headings';
      } else {
        return `--mantine-font-family-${camelToKebab(name.join('-'))}`;
      }
    } else if (category === 'fontSize') {
      return name.length > 0
        ? `--mantine-font-size-${camelToKebab(name.join('-'))}`
        : '--mantine-font-size';
    } else if (category === 'fontWeight') {
      return name.length > 0
        ? `--mantine-font-weight-${camelToKebab(name.join('-'))}`
        : '--mantine-font-weight';
    } else if (category === 'lineHeight') {
      return name.length > 0
        ? `--mantine-line-height-${camelToKebab(name.join('-'))}`
        : '--mantine-line-height';
    }
  }

  // Handle zIndex specially (convert to kebab-case)
  if (cleanPath[0] === 'zIndex') {
    const name = cleanPath.slice(1);
    return `--mantine-z-index-${camelToKebab(name.join('-'))}`;
  }

  // Convert all path segments to kebab-case
  const kebabPath = cleanPath.map(segment => camelToKebab(segment));
  return `--mantine-${kebabPath.join('-')}`;
}

/**
 * Convert token value to CSS value
 */
function tokenValueToCss(value, type) {
  if (typeof value === 'string') {
    return value;
  }

  if (Array.isArray(value)) {
    // Font family or shadow
    if (type === 'fontFamily') {
      return value.map(f => f.includes(' ') ? `"${f}"` : f).join(', ');
    }
    // Shadow
    if (type === 'shadow') {
      return value.map(s => {
        const { offsetX = '0px', offsetY = '0px', blur = '0px', spread = '0px', color = '#000000' } = s;
        return `${offsetX} ${offsetY} ${blur} ${spread} ${color}`;
      }).join(', ');
    }
    return value.join(', ');
  }

  if (typeof value === 'number') {
    return String(value);
  }

  if (typeof value === 'object' && value !== null) {
    // Dimension object
    if ('value' in value && 'unit' in value) {
      return `${value.value}${value.unit}`;
    }
  }

  return String(value);
}

/**
 * Traverse token tree and collect all tokens with their CSS variable names
 */
function collectTokens(obj, rootTokens, path = [], type = null, result = []) {
  // Skip metadata properties
  if (path.length > 0 && path[path.length - 1].startsWith('$')) {
    return result;
  }

  // If this object has $value, it's a token
  if (obj && typeof obj === 'object' && '$value' in obj) {
    const tokenType = obj.$type || type;
    const cssVar = tokenPathToCssVar(path);
    const resolvedValue = resolveAlias(obj.$value, rootTokens);
    const cssValue = tokenValueToCss(resolvedValue, tokenType);

    result.push({
      path: [...path],
      name: cssVar,
      value: cssValue,
      type: tokenType,
      description: obj.$description || ''
    });

    return result;
  }

  // Otherwise, recurse into children
  if (obj && typeof obj === 'object') {
    const currentType = obj.$type || type;

    for (const [key, value] of Object.entries(obj)) {
      if (!key.startsWith('$')) {
        collectTokens(value, rootTokens, [...path, key], currentType, result);
      }
    }
  }

  return result;
}

// Collect tokens from both files
// Pass the root tokens object so aliases can be resolved
const lightTokens = collectTokens(tokens, tokens);
// Dark mode tokens can also reference primitive colors from the main tokens
const darkTokens = collectTokens(tokensDark, tokens);

console.log(`✅ Collected ${lightTokens.length} light mode tokens`);
console.log(`✅ Collected ${darkTokens.length} dark mode tokens\n`);

/**
 * Add Mantine-specific heading variables (h1-h6)
 * These map to our existing font-size, line-height, and font-weight tokens
 */
function addHeadingTokens(tokens) {
  // Heading definitions based on our typography system
  const headings = [
    { level: 'h1', size: '4xl', weight: 'bold', lineHeight: 'tight' },      // 36px
    { level: 'h2', size: '3xl', weight: 'bold', lineHeight: 'tight' },      // 30px
    { level: 'h3', size: '2xl', weight: 'semibold', lineHeight: 'tight' },  // 24px
    { level: 'h4', size: 'xl', weight: 'semibold', lineHeight: 'tight' },   // 20px
    { level: 'h5', size: 'lg', weight: 'semibold', lineHeight: 'tight' },   // 18px
    { level: 'h6', size: 'md', weight: 'semibold', lineHeight: 'tight' },   // 16px
  ];

  const headingTokens = [];

  for (const heading of headings) {
    // Find the corresponding tokens
    const sizeToken = tokens.find(t => t.name === `--mantine-font-size-${heading.size}`);
    const weightToken = tokens.find(t => t.name === `--mantine-font-weight-${heading.weight}`);
    const lineHeightToken = tokens.find(t => t.name === `--mantine-line-height-${heading.lineHeight}`);

    if (sizeToken) {
      headingTokens.push({
        path: [heading.level, 'font-size'],
        name: `--mantine-${heading.level}-font-size`,
        value: sizeToken.value,
        type: 'dimension',
        description: `${heading.level.toUpperCase()} font size`
      });
    }

    if (lineHeightToken) {
      headingTokens.push({
        path: [heading.level, 'line-height'],
        name: `--mantine-${heading.level}-line-height`,
        value: lineHeightToken.value,
        type: 'number',
        description: `${heading.level.toUpperCase()} line height`
      });
    }

    if (weightToken) {
      headingTokens.push({
        path: [heading.level, 'font-weight'],
        name: `--mantine-${heading.level}-font-weight`,
        value: weightToken.value,
        type: 'fontWeight',
        description: `${heading.level.toUpperCase()} font weight`
      });
    }
  }

  return headingTokens;
}

/**
 * Add missing Mantine tokens
 */
function addMissingTokens(tokens) {
  const missingTokens = [];

  // Add radius-default (should reference radius-md)
  const radiusMd = tokens.find(t => t.name === '--mantine-radius-md');
  if (radiusMd) {
    missingTokens.push({
      path: ['radius', 'default'],
      name: '--mantine-radius-default',
      value: radiusMd.value,
      type: 'dimension',
      description: 'Default border radius'
    });
  }

  return missingTokens;
}

// Add heading tokens and other missing tokens
const headingTokens = addHeadingTokens(lightTokens);
const missingTokens = addMissingTokens(lightTokens);

lightTokens.push(...headingTokens, ...missingTokens);

console.log(`✨ Added ${headingTokens.length} heading tokens (h1-h6)`);
console.log(`✨ Added ${missingTokens.length} missing Mantine tokens\n`);

/**
 * Generate CSS content
 */
function generateCss(tokens, selector = ':root') {
  const lines = [`${selector} {`];

  // Group tokens by category for better organization
  const byCategory = {};
  for (const token of tokens) {
    const category = token.path[0] || 'other';
    if (!byCategory[category]) {
      byCategory[category] = [];
    }
    byCategory[category].push(token);
  }

  // Output tokens grouped by category
  for (const [category, categoryTokens] of Object.entries(byCategory)) {
    lines.push(`  /* ${category.charAt(0).toUpperCase() + category.slice(1)} */`);

    for (const token of categoryTokens) {
      if (token.description) {
        lines.push(`  /* ${token.description} */`);
      }
      lines.push(`  ${token.name}: ${token.value};`);
    }

    lines.push('');
  }

  lines.push('}');
  return lines.join('\n');
}

// Generate CSS file
const cssContent = `/**
 * ClearCo Design System - Design Tokens
 * Generated from DTCG token files
 * DO NOT EDIT MANUALLY - Run 'npm run tokens:build' to regenerate
 */

${generateCss(lightTokens, ':root')}

${generateCss(darkTokens, '[data-theme="dark"]')}

/**
 * Legacy compatibility aliases
 * These map old variable names to new Mantine-compliant names
 */
:root {
  /* Legacy color aliases */
  --color-primary: var(--mantine-color-primary);
  --color-text: var(--mantine-color-text-default);
  --color-text-secondary: var(--mantine-color-text-secondary);
  --color-background: var(--mantine-color-background-default);
  --color-background-alt: var(--mantine-color-background-alt);
  --color-border: var(--mantine-color-border-default);

  /* Legacy spacing aliases */
  --spacing-xs: var(--mantine-spacing-xs);
  --spacing-sm: var(--mantine-spacing-sm);
  --spacing-md: var(--mantine-spacing-md);
  --spacing-lg: var(--mantine-spacing-lg);
  --spacing-xl: var(--mantine-spacing-xl);
  --spacing-2xl: var(--mantine-spacing-2xl);

  /* Legacy typography aliases */
  --font-family: var(--mantine-font-family);
  --font-size-sm: var(--mantine-font-size-sm);
  --font-size-base: var(--mantine-font-size-md);
  --font-size-lg: var(--mantine-font-size-lg);
  --font-size-xl: var(--mantine-font-size-xl);
  --font-size-2xl: var(--mantine-font-size-2xl);
  --font-size-3xl: var(--mantine-font-size-3xl);
  --font-size-4xl: var(--mantine-font-size-4xl);

  /* Old camelCase variable name aliases (for migration) */
  --mantine-typography-fontFamily-body: var(--mantine-font-family);
  --mantine-typography-fontFamily-heading: var(--mantine-font-family-headings);
  --mantine-typography-fontFamily-monospace: var(--mantine-font-family-monospace);
  --mantine-typography-fontSize-xs: var(--mantine-font-size-xs);
  --mantine-typography-fontSize-sm: var(--mantine-font-size-sm);
  --mantine-typography-fontSize-md: var(--mantine-font-size-md);
  --mantine-typography-fontSize-lg: var(--mantine-font-size-lg);
  --mantine-typography-fontSize-xl: var(--mantine-font-size-xl);
  --mantine-typography-fontSize-2xl: var(--mantine-font-size-2xl);
  --mantine-typography-fontSize-3xl: var(--mantine-font-size-3xl);
  --mantine-typography-fontSize-4xl: var(--mantine-font-size-4xl);
  --mantine-typography-fontWeight-normal: var(--mantine-font-weight-normal);
  --mantine-typography-fontWeight-medium: var(--mantine-font-weight-medium);
  --mantine-typography-fontWeight-semibold: var(--mantine-font-weight-semibold);
  --mantine-typography-fontWeight-bold: var(--mantine-font-weight-bold);
  --mantine-typography-lineHeight-tight: var(--mantine-line-height-tight);
  --mantine-typography-lineHeight-normal: var(--mantine-line-height-normal);
  --mantine-typography-lineHeight-relaxed: var(--mantine-line-height-relaxed);
  --mantine-zIndex-app: var(--mantine-z-index-app);
  --mantine-zIndex-modal: var(--mantine-z-index-modal);
  --mantine-zIndex-popover: var(--mantine-z-index-popover);
  --mantine-zIndex-overlay: var(--mantine-z-index-overlay);
  --mantine-zIndex-max: var(--mantine-z-index-max);
}
`;

// Ensure output directory exists
const outputDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write CSS file
fs.writeFileSync(OUTPUT_FILE, cssContent, 'utf-8');

console.log(`✅ Generated CSS tokens: ${OUTPUT_FILE}`);
console.log(`📊 Statistics:`);
console.log(`   - Total tokens: ${lightTokens.length + darkTokens.length}`);
console.log(`   - Light mode: ${lightTokens.length}`);
console.log(`   - Dark mode: ${darkTokens.length}`);
console.log('\n✨ Token build complete!\n');
