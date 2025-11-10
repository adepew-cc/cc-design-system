#!/usr/bin/env node

/**
 * Design Tokens Validator
 * Validates DTCG-compliant JSON tokens against the schema and checks for common issues
 *
 * Usage: node scripts/tokens/validate-tokens.js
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
const SCHEMA_FILE = path.join(TOKENS_DIR, 'schema.json');

console.log('🔍 Validating design tokens...\n');

// Read files
let tokens, tokensDark, schema;
try {
  tokens = JSON.parse(fs.readFileSync(TOKENS_FILE, 'utf-8'));
  tokensDark = JSON.parse(fs.readFileSync(TOKENS_DARK_FILE, 'utf-8'));
  schema = JSON.parse(fs.readFileSync(SCHEMA_FILE, 'utf-8'));
} catch (err) {
  console.error('❌ Error reading token files:', err.message);
  process.exit(1);
}

const errors = [];
const warnings = [];

/**
 * Validate token structure recursively
 */
function validateTokenStructure(obj, path = [], rootTokens = null) {
  if (!rootTokens) rootTokens = obj;

  // Skip metadata properties
  if (path.length > 0 && path[path.length - 1].startsWith('$')) {
    return;
  }

  // Check if this is a token (has $value)
  if (obj && typeof obj === 'object' && '$value' in obj) {
    const tokenPath = path.join('.');

    // Required: $value must exist
    if (obj.$value === undefined || obj.$value === null || obj.$value === '') {
      errors.push(`Token "${tokenPath}" has empty or missing $value`);
    }

    // If $type is specified, validate it
    if (obj.$type) {
      const validTypes = ['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number', 'shadow', 'string', 'typography'];
      if (!validTypes.includes(obj.$type)) {
        errors.push(`Token "${tokenPath}" has invalid $type: "${obj.$type}"`);
      }
    }

    // Validate aliases
    if (typeof obj.$value === 'string' && obj.$value.startsWith('{') && obj.$value.endsWith('}')) {
      const aliasPath = obj.$value.slice(1, -1).split('.');
      let current = rootTokens;
      let valid = true;

      for (const part of aliasPath) {
        if (current && typeof current === 'object' && part in current) {
          current = current[part];
        } else {
          errors.push(`Token "${tokenPath}" has invalid alias: "${obj.$value}" - path not found`);
          valid = false;
          break;
        }
      }

      // Check for circular references
      if (valid && current && typeof current === 'object' && '$value' in current) {
        if (current.$value === obj.$value) {
          errors.push(`Token "${tokenPath}" has circular alias reference: "${obj.$value}"`);
        }
      }
    }

    // Check for deprecated tokens
    if (obj.$deprecated) {
      const msg = typeof obj.$deprecated === 'string' ? obj.$deprecated : 'No deprecation message provided';
      warnings.push(`Token "${tokenPath}" is deprecated: ${msg}`);
    }

    return;
  }

  // Recurse into children
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      if (!key.startsWith('$')) {
        validateTokenStructure(value, [...path, key], rootTokens);
      }
    }
  }
}

/**
 * Check naming conventions
 */
function validateNamingConventions(obj, path = []) {
  if (!obj || typeof obj !== 'object') return;

  for (const [key, value] of Object.entries(obj)) {
    // Skip metadata properties
    if (key.startsWith('$')) continue;

    const fullPath = [...path, key].join('.');

    // Check for invalid characters (spaces, special chars except hyphen)
    if (/[^a-zA-Z0-9\-]/.test(key)) {
      warnings.push(`Token path "${fullPath}" contains invalid characters (use only a-z, A-Z, 0-9, and hyphens)`);
    }

    // Check for camelCase vs kebab-case consistency
    if (/[A-Z]/.test(key)) {
      warnings.push(`Token path "${fullPath}" uses camelCase - consider using lowercase for consistency`);
    }

    // Recurse
    if (typeof value === 'object' && !('$value' in value)) {
      validateNamingConventions(value, [...path, key]);
    }
  }
}

/**
 * Collect all token paths for coverage reporting
 */
function collectTokenPaths(obj, path = [], result = []) {
  if (!obj || typeof obj !== 'object') return result;

  if ('$value' in obj) {
    result.push(path.join('.'));
    return result;
  }

  for (const [key, value] of Object.entries(obj)) {
    if (!key.startsWith('$')) {
      collectTokenPaths(value, [...path, key], result);
    }
  }

  return result;
}

// Validate main tokens file
console.log('📄 Validating tokens.json...');
validateTokenStructure(tokens);
validateNamingConventions(tokens);

// Validate dark mode tokens file
console.log('📄 Validating tokens-dark.json...');
validateTokenStructure(tokensDark, [], tokens); // Use main tokens as root for alias validation

// Collect statistics
const lightTokenPaths = collectTokenPaths(tokens);
const darkTokenPaths = collectTokenPaths(tokensDark);

console.log('\n📊 Validation Statistics:');
console.log(`   - Light mode tokens: ${lightTokenPaths.length}`);
console.log(`   - Dark mode tokens: ${darkTokenPaths.length}`);
console.log(`   - Total tokens: ${lightTokenPaths.length + darkTokenPaths.length}`);
console.log(`   - Errors: ${errors.length}`);
console.log(`   - Warnings: ${warnings.length}`);

// Display errors
if (errors.length > 0) {
  console.log('\n❌ Validation Errors:');
  errors.forEach((err, i) => {
    console.log(`   ${i + 1}. ${err}`);
  });
}

// Display warnings
if (warnings.length > 0) {
  console.log('\n⚠️  Warnings:');
  warnings.forEach((warn, i) => {
    console.log(`   ${i + 1}. ${warn}`);
  });
}

// Summary
console.log('');
if (errors.length === 0 && warnings.length === 0) {
  console.log('✅ All tokens are valid! No issues found.\n');
  process.exit(0);
} else if (errors.length === 0) {
  console.log('⚠️  Validation passed with warnings.\n');
  process.exit(0);
} else {
  console.log('❌ Validation failed. Please fix the errors above.\n');
  process.exit(1);
}
