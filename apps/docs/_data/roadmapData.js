/**
 * Eleventy Data File - Roadmap Data Loader
 * Loads all component roadmap data from YAML files
 */

import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default function() {
  const componentsDir = path.join(__dirname, '../content/roadmap/components');
  const metadataPath = path.join(__dirname, '../content/roadmap/metadata.yml');
  const categoriesPath = path.join(__dirname, '../content/roadmap/categories.yml');

  // Load metadata
  const metadata = yaml.load(fs.readFileSync(metadataPath, 'utf-8'));

  // Load categories
  const categoriesData = yaml.load(fs.readFileSync(categoriesPath, 'utf-8'));

  // Load all component files
  const components = [];
  const files = fs.readdirSync(componentsDir);

  for (const file of files) {
    if (file.endsWith('.yml')) {
      try {
        const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
        const component = yaml.load(content);
        if (component && component.id) {
          components.push(component);
        }
      } catch (error) {
        console.warn(`Warning: Could not parse ${file}:`, error.message);
      }
    }
  }

  // Calculate aggregate stats
  const stats = {
    total: components.length,
    byStatus: {},
    byPriority: {},
    byCategory: {},
    avgCompleteness: 0,
    withDocs: 0,
    withoutDocs: 0
  };

  let totalCompleteness = 0;

  components.forEach(comp => {
    const status = comp.status?.implementation || 'Unknown';
    const priority = comp.priority || 'Unknown';
    const category = comp.category || 'misc';

    stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
    stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;

    if (comp.completeness?.overall !== undefined) {
      totalCompleteness += comp.completeness.overall;
    }

    if (comp.documentation?.exists) {
      stats.withDocs++;
    } else {
      stats.withoutDocs++;
    }
  });

  stats.avgCompleteness = components.length > 0
    ? Math.round(totalCompleteness / components.length)
    : 0;

  // Sort components by priority then name
  const priorityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3, 'Unknown': 4 };
  components.sort((a, b) => {
    const priorityDiff = (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4);
    if (priorityDiff !== 0) return priorityDiff;
    return (a.name || '').localeCompare(b.name || '');
  });

  return {
    components,
    metadata,
    categories: categoriesData.categories,
    stats
  };
}
