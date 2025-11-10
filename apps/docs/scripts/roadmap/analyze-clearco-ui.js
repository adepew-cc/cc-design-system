#!/usr/bin/env node

/**
 * ClearCo UI Component Analysis Script
 * Analyzes @clearcompany/clearco-ui package and generates roadmap data
 *
 * Usage: node scripts/roadmap/analyze-clearco-ui.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';
import { getMantineComponent, calculatePropCoverage, calculateVariantCoverage } from './mantine-reference.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const CLEARCO_UI_PATH = path.join(__dirname, '../../node_modules/@clearcompany/clearco-ui');
const INDEX_CORE_PATH = path.join(CLEARCO_UI_PATH, 'lib/indexCore.d.ts');
const OUTPUT_DIR = path.join(__dirname, '../../content/roadmap/components');
const DOCS_DIR = path.join(__dirname, '../../pages/design-system');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('🔍 Analyzing ClearCo UI components...\n');

// Read and parse indexCore.d.ts
const indexContent = fs.readFileSync(INDEX_CORE_PATH, 'utf-8');

// Extract component exports using regex
const componentExports = [];
const exportRegex = /export \{ ([^}]+) \}/g;
const namedExportRegex = /export \{ ([^,]+)(?:, type [^}]+)? \} from '\.\/([^']+)'/g;

let match;
while ((match = namedExportRegex.exec(indexContent)) !== null) {
  const componentName = match[1].trim();
  const modulePath = match[2].trim();

  // Skip type-only exports and utilities
  if (componentName.includes('type ') || componentName.includes('Props') ||
      componentName.includes('use') || componentName.includes('Utils') ||
      modulePath.includes('utils') || modulePath.includes('hooks') ||
      modulePath.includes('deprecated')) {
    continue;
  }

  componentExports.push({
    name: componentName,
    module: modulePath,
    definitionPath: path.join(CLEARCO_UI_PATH, `lib/${modulePath}`)
  });
}

console.log(`Found ${componentExports.length} component exports\n`);

// Component categorization (based on module path patterns)
function categorizeComponent(modulePath, componentName) {
  const lowerModule = modulePath.toLowerCase();
  const lowerName = componentName.toLowerCase();

  if (lowerName.includes('input') || lowerName.includes('checkbox') ||
      lowerName.includes('switch') || lowerName.includes('radio')) {
    return 'inputs';
  } else if (lowerName.includes('button') || lowerName.includes('burger')) {
    return 'buttons';
  } else if (lowerName.includes('tab') || lowerName.includes('nav') ||
             lowerName.includes('stepper') || lowerName.includes('breadcrumb')) {
    return 'navigation';
  } else if (lowerName.includes('modal') || lowerName.includes('drawer') ||
             lowerName.includes('menu') || lowerName.includes('popover') ||
             lowerName.includes('tooltip')) {
    return 'overlays';
  } else if (lowerName.includes('badge') || lowerName.includes('avatar') ||
             lowerName.includes('indicator') || lowerName.includes('card') ||
             lowerName.includes('accordion') || lowerName.includes('table')) {
    return 'dataDisplay';
  } else if (lowerName.includes('grid') || lowerName.includes('appshell') ||
             lowerName.includes('layout') || lowerName.includes('stack') ||
             lowerName.includes('group') || lowerName.includes('flex')) {
    return 'layout';
  } else if (lowerName.includes('alert') || lowerName.includes('loader') ||
             lowerName.includes('progress') || lowerName.includes('notification')) {
    return 'feedback';
  } else if (lowerName.includes('select') || lowerName.includes('autocomplete') ||
             lowerName.includes('multiselect') || lowerName.includes('combobox')) {
    return 'combobox';
  }
  return 'misc';
}

// Check if component has documentation
function hasDocumentation(componentName) {
  const docFiles = fs.readdirSync(DOCS_DIR);
  const componentSlug = componentName.toLowerCase().replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  return docFiles.some(file => file.includes(componentSlug));
}

// Determine priority based on component type and usage
function determinePriority(componentName, category) {
  const critical = ['Button', 'TextInput', 'Select', 'Modal', 'Checkbox', 'Switch'];
  const high = ['Badge', 'Avatar', 'Loader', 'Progress', 'Drawer', 'Tabs', 'Alert'];

  if (critical.includes(componentName)) return 'Critical';
  if (high.includes(componentName)) return 'High';
  if (category === 'inputs' || category === 'buttons') return 'High';
  if (category === 'layout' || category === 'typography') return 'Medium';
  return 'Low';
}

// Determine implementation status (simplified - manual review needed)
function determineStatus(componentName, hasDoc) {
  // Components that exist but are known to be incomplete
  const partial = ['Button', 'Tabs', 'Modal', 'Select'];
  const complete = ['Avatar', 'Badge'];

  if (complete.includes(componentName)) return 'Complete';
  if (partial.includes(componentName)) return 'Partial';
  if (hasDoc) return 'Minimal';
  return 'Not Started';
}

// Process each component
const components = [];

for (const comp of componentExports) {
  const category = categorizeComponent(comp.module, comp.name);
  const mantineRef = getMantineComponent(comp.name);
  const hasDoc = hasDocumentation(comp.name);
  const priority = determinePriority(comp.name, category);
  const status = determineStatus(comp.name, hasDoc);

  // Calculate completeness (simplified)
  const completenessMap = {
    'Complete': 85,
    'Partial': 60,
    'Minimal': 30,
    'Not Started': 0
  };

  const componentData = {
    id: comp.name.toLowerCase(),
    name: comp.name,
    category: category,
    mantineComponent: !!mantineRef,
    mantineVersion: '8.1.1',

    status: {
      implementation: status,
      documentation: hasDoc ? 'Complete' : 'Missing',
      testing: 'Unknown'
    },

    completeness: {
      overall: completenessMap[status] || 50,
      props: completenessMap[status] || 50,
      variants: completenessMap[status] || 50,
      subComponents: 0,
      accessibility: completenessMap[status] || 50
    },

    implementation: {
      clearCoVersion: '0.5.4-alpha.251006.0',
      filePath: `lib/${comp.module}`,
      exported: true
    },

    features: {
      implemented: [
        {
          name: 'Basic functionality',
          items: ['Component exported and available']
        }
      ],
      missing: mantineRef ? [
        {
          name: 'Needs detailed analysis',
          priority: 'Medium',
          mantineSupport: true,
          description: 'Run manual analysis to identify specific missing features'
        }
      ] : [],
      customAdditions: []
    },

    documentation: {
      exists: hasDoc,
      path: hasDoc ? `apps/docs/pages/design-system/${comp.name.toLowerCase()}.md` : null,
      quality: hasDoc ? 'Unknown' : 'N/A',
      hasExamples: hasDoc,
      hasApiReference: false,
      hasDemoIsland: hasDoc
    },

    priority: priority,

    notes: [
      'Auto-generated entry - needs manual review',
      mantineRef ? `Mantine reference: ${mantineRef.mantineUrl}` : 'Not a standard Mantine component - may be custom'
    ],

    mantineReference: mantineRef ? {
      url: mantineRef.mantineUrl,
      docsChecked: new Date().toISOString().split('T')[0]
    } : null,

    lastUpdated: new Date().toISOString().split('T')[0],
    assignedTo: null
  };

  components.push(componentData);

  // Write component YAML file
  const yamlContent = yaml.dump(componentData, {
    indent: 2,
    lineWidth: 120,
    noRefs: true
  });

  const outputPath = path.join(OUTPUT_DIR, `${comp.name.toLowerCase()}.yml`);

  // Only write if file doesn't exist (preserve manual edits)
  if (!fs.existsSync(outputPath)) {
    fs.writeFileSync(outputPath, `---\n# ${comp.name} Component Roadmap Entry\n# Auto-generated - please review and enhance\n\n${yamlContent}`);
    console.log(`✅ Created: ${comp.name.toLowerCase()}.yml`);
  } else {
    console.log(`⏭️  Skipped: ${comp.name.toLowerCase()}.yml (already exists)`);
  }
}

// Update metadata with statistics
const metadataPath = path.join(__dirname, '../../content/roadmap/metadata.yml');
const metadata = yaml.load(fs.readFileSync(metadataPath, 'utf-8'));

// Calculate statistics
const statusCounts = components.reduce((acc, comp) => {
  const status = comp.status.implementation.replace(' ', '');
  acc[status.toLowerCase()] = (acc[status.toLowerCase()] || 0) + 1;
  return acc;
}, {});

const priorityCounts = components.reduce((acc, comp) => {
  acc[comp.priority.toLowerCase()] = (acc[comp.priority.toLowerCase()] || 0) + 1;
  return acc;
}, {});

metadata.coverage.totalClearCoComponents = components.length;
metadata.statistics = {
  notStarted: statusCounts.notstarted || 0,
  minimal: statusCounts.minimal || 0,
  partial: statusCounts.partial || 0,
  complete: statusCounts.complete || 0,
  deprecated: 13
};

metadata.priorities = {
  critical: priorityCounts.critical || 0,
  high: priorityCounts.high || 0,
  medium: priorityCounts.medium || 0,
  low: priorityCounts.low || 0
};

metadata.audit.lastUpdated = new Date().toISOString().split('T')[0];

// Write updated metadata
fs.writeFileSync(metadataPath, yaml.dump(metadata, { indent: 2, lineWidth: 120 }));

console.log('\n📊 Analysis Summary:');
console.log(`   Total components: ${components.length}`);
console.log(`   With documentation: ${components.filter(c => c.documentation.exists).length}`);
console.log(`   Status breakdown:`);
console.log(`     - Not Started: ${statusCounts.notstarted || 0}`);
console.log(`     - Minimal: ${statusCounts.minimal || 0}`);
console.log(`     - Partial: ${statusCounts.partial || 0}`);
console.log(`     - Complete: ${statusCounts.complete || 0}`);
console.log('\n✅ Analysis complete! Component data generated in content/roadmap/components/');
console.log('📝 Next steps:');
console.log('   1. Review generated YAML files and add specific details');
console.log('   2. Update completeness percentages based on actual analysis');
console.log('   3. Add missing features lists');
console.log('   4. Update priority and notes fields');
