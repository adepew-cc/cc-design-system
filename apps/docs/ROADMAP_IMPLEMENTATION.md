# ClearCo UI Roadmap - Implementation Guide

## ✅ What's Been Completed

### Phase 1-2: Foundation & Analysis (COMPLETE)

The following has been implemented and is ready to use:

1. **Data Structure** ✅
   - `content/roadmap/metadata.yml` - Global roadmap metadata
   - `content/roadmap/categories.yml` - Component categories
   - `content/roadmap/components/` - Directory for component YAML files
   - `content/roadmap/components/button.yml` - Example component entry

2. **Analysis Scripts** ✅
   - `scripts/roadmap/mantine-reference.js` - Comprehensive Mantine v8.1.1 component reference
   - `scripts/roadmap/analyze-clearco-ui.js` - TypeScript analysis script
   - Package scripts added: `npm run analyze-clearco-ui` and `npm run update-roadmap`

3. **Dependencies** ✅
   - `js-yaml` added to package.json for YAML processing

---

## 🚀 Quick Start - Run the Analysis

### Step 1: Install Dependencies

```bash
npm install
# or
pnpm install
```

### Step 2: Run the Analysis Script

```bash
npm run analyze-clearco-ui
```

This will:
- Parse `@clearcompany/clearco-ui/lib/indexCore.d.ts`
- Extract all exported components
- Generate YAML files in `content/roadmap/components/`
- Update `content/roadmap/metadata.yml` with statistics
- Preserve any existing manual edits

### Step 3: Review Generated Data

Check `content/roadmap/components/` for auto-generated component entries. Each file contains:
- Component metadata
- Status (implementation, documentation, testing)
- Completeness percentages
- Features (implemented, missing, custom additions)
- Priority and notes
- Mantine reference links

### Step 4: Manual Enhancement

The auto-generated data provides a baseline. You should:
1. Review each component's completeness percentages
2. Add specific missing features
3. Update notes with relevant context
4. Adjust priorities based on team needs
5. Add assignee information

---

## 📋 Remaining Work (Phases 3-12)

### Phase 3: Configure Decap CMS Collections

**Estimated Time:** 1-2 hours

**Files to Create/Modify:**
- `admin/config.yml`

**What to Add:**

```yaml
collections:
  # Roadmap Metadata Collection
  - name: "roadmap_metadata"
    label: "Roadmap Metadata"
    folder: "content/roadmap"
    create: false
    slug: "{{slug}}"
    fields:
      - {label: "Audit Date", name: "audit.date", widget: "date"}
      - {label: "ClearCo Version", name: "audit.clearCoVersion", widget: "string"}
      - {label: "Mantine Version", name: "audit.mantineVersion", widget: "string"}
      # Add more fields as needed

  # Component Roadmap Collection
  - name: "roadmap_components"
    label: "Roadmap Components"
    folder: "content/roadmap/components"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "ID", name: "id", widget: "string"}
      - {label: "Name", name: "name", widget: "string"}
      - {label: "Category", name: "category", widget: "select", options: ["inputs", "buttons", "navigation", "overlays", "dataDisplay", "layout", "typography", "feedback", "misc", "combobox"]}

      - label: "Status"
        name: "status"
        widget: "object"
        fields:
          - {label: "Implementation", name: "implementation", widget: "select", options: ["Not Started", "Minimal", "Partial", "Complete", "Deprecated"]}
          - {label: "Documentation", name: "documentation", widget: "select", options: ["Missing", "Incomplete", "Partial", "Complete"]}
          - {label: "Testing", name: "testing", widget: "select", options: ["Not Started", "Partial", "Complete", "Unknown"]}

      - label: "Completeness"
        name: "completeness"
        widget: "object"
        fields:
          - {label: "Overall %", name: "overall", widget: "number", min: 0, max: 100}
          - {label: "Props %", name: "props", widget: "number", min: 0, max: 100}
          - {label: "Variants %", name: "variants", widget: "number", min: 0, max: 100}
          - {label: "Sub-components %", name: "subComponents", widget: "number", min: 0, max: 100}
          - {label: "Accessibility %", name: "accessibility", widget: "number", min: 0, max: 100}

      - {label: "Priority", name: "priority", widget: "select", options: ["Critical", "High", "Medium", "Low"]}

      - label: "Features - Implemented"
        name: "features.implemented"
        widget: "list"
        fields:
          - {label: "Name", name: "name", widget: "string"}
          - {label: "Items", name: "items", widget: "list"}

      - label: "Features - Missing"
        name: "features.missing"
        widget: "list"
        fields:
          - {label: "Name", name: "name", widget: "string"}
          - {label: "Priority", name: "priority", widget: "select", options: ["Critical", "High", "Medium", "Low"]}
          - {label: "Mantine Support", name: "mantineSupport", widget: "boolean"}
          - {label: "Description", name: "description", widget: "text"}

      - {label: "Notes", name: "notes", widget: "list"}
      - {label: "Assigned To", name: "assignedTo", widget: "string", required: false}
      - {label: "Last Updated", name: "lastUpdated", widget: "date"}
```

### Phase 4: Create Roadmap Page & Data Loader

**Estimated Time:** 2-3 hours

**Files to Create:**

1. **`_data/roadmapData.js`** - Eleventy data file

```javascript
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
  const categories = yaml.load(fs.readFileSync(categoriesPath, 'utf-8'));

  // Load all component files
  const components = [];
  const files = fs.readdirSync(componentsDir);

  for (const file of files) {
    if (file.endsWith('.yml')) {
      const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
      const component = yaml.load(content);
      components.push(component);
    }
  }

  // Calculate aggregate stats
  const stats = {
    total: components.length,
    byStatus: {},
    byPriority: {},
    byCategory: {},
    avgCompleteness: 0
  };

  let totalCompleteness = 0;

  components.forEach(comp => {
    const status = comp.status.implementation;
    const priority = comp.priority;
    const category = comp.category;

    stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
    stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
    totalCompleteness += comp.completeness.overall;
  });

  stats.avgCompleteness = Math.round(totalCompleteness / components.length);

  return {
    components,
    metadata,
    categories: categories.categories,
    stats
  };
}
```

2. **`pages/roadmap.njk`** - Main roadmap page

```njk
---
layout: layouts/base.njk
title: ClearCo UI Roadmap
description: Component implementation roadmap and progress tracking
permalink: /roadmap/
---

<div class="roadmap-container">
  <header class="roadmap-header">
    <h1>ClearCo UI Roadmap</h1>
    <p>Track the implementation status of all ClearCo UI components compared to Mantine v{{ roadmapData.metadata.audit.mantineVersion }}</p>

    <div class="roadmap-stats">
      <div class="stat-card">
        <h3>{{ roadmapData.stats.total }}</h3>
        <p>Total Components</p>
      </div>
      <div class="stat-card">
        <h3>{{ roadmapData.stats.avgCompleteness }}%</h3>
        <p>Avg Completeness</p>
      </div>
      <div class="stat-card">
        <h3>{{ roadmapData.stats.byStatus['Complete'] or 0 }}</h3>
        <p>Complete</p>
      </div>
      <div class="stat-card">
        <h3>{{ roadmapData.stats.byStatus['Partial'] or 0 }}</h3>
        <p>Partial</p>
      </div>
    </div>
  </header>

  <!-- Simple table view for now -->
  <div class="roadmap-table">
    <table>
      <thead>
        <tr>
          <th>Component</th>
          <th>Category</th>
          <th>Status</th>
          <th>Completeness</th>
          <th>Priority</th>
          <th>Documentation</th>
        </tr>
      </thead>
      <tbody>
        {% for component in roadmapData.components | sort(attribute='name') %}
        <tr>
          <td><strong>{{ component.name }}</strong></td>
          <td>{{ component.category }}</td>
          <td>
            <span class="status-badge status-{{ component.status.implementation | lower | replace(' ', '-') }}">
              {{ component.status.implementation }}
            </span>
          </td>
          <td>
            <div class="progress-bar">
              <div class="progress-fill" style="width: {{ component.completeness.overall }}%"></div>
              <span>{{ component.completeness.overall }}%</span>
            </div>
          </td>
          <td>
            <span class="priority-badge priority-{{ component.priority | lower }}">
              {{ component.priority }}
            </span>
          </td>
          <td>
            {% if component.documentation.exists %}
              <a href="{{ component.documentation.path }}">View Docs</a>
            {% else %}
              <span class="text-muted">No docs</span>
            {% endif %}
          </td>
        </tr>
        {% endfor %}
      </tbody>
    </table>
  </div>
</div>
```

### Phase 5-6: Interactive Islands (Table & Kanban)

**Estimated Time:** 8-12 hours

These are complex React components. The basic structure:

**`_islands/roadmap-table.jsx`**:
- Uses React state for filtering/sorting
- Implements multi-select filters
- Sortable column headers
- Export to CSV functionality
- Component detail modal

**`_islands/roadmap-kanban.jsx`**:
- Kanban columns by status
- Component cards
- Drag & drop (optional)
- Same filtering as table view

**Recommended libraries:**
- `@tanstack/react-table` for the table
- `react-beautiful-dnd` for drag & drop (optional)
- Custom hooks for filtering/sorting

### Phase 7: Component Detail Modal

**Estimated Time:** 2-3 hours

Create `_islands/components/ComponentDetailModal.jsx` that shows:
- Full component information
- Progress breakdown
- Feature checklists
- Links to docs and Mantine reference

### Phase 8: Styling

**Estimated Time:** 2-3 hours

Create `public/css/roadmap.css` with:
- Table styles
- Filter bar
- Kanban board layout
- Status/priority badges
- Progress bars
- Responsive design

### Phase 9: URL State Management

**Estimated Time:** 1-2 hours

Create `_islands/hooks/useUrlState.js` to:
- Sync filters to URL params
- Enable shareable views
- Browser navigation support

---

## 🎯 Priority Order for Implementation

1. **HIGH PRIORITY** (Do First):
   - Phase 4: Basic roadmap page (get data displaying)
   - Phase 10: Run analysis script and populate data
   - Phase 8: Basic styling for readability

2. **MEDIUM PRIORITY** (Do Second):
   - Phase 3: Decap CMS config (enable team editing)
   - Phase 5: Interactive table with filtering
   - Phase 7: Component detail modal

3. **LOWER PRIORITY** (Nice to Have):
   - Phase 6: Kanban board view
   - Phase 9: URL state management
   - Advanced filtering features

---

## 📊 Current State Summary

### What Works Now:
- ✅ Analysis script can generate component data
- ✅ Data structure is defined and ready
- ✅ Example component (Button) is fully documented
- ✅ Mantine reference data is complete

### What Needs Work:
- ⏳ Basic roadmap page to display data
- ⏳ Decap CMS configuration for editing
- ⏳ Interactive filtering/sorting
- ⏳ Visual enhancements (Kanban, charts)

---

## 🔄 Workflow for Using the Roadmap

### For Initial Setup:
1. Run `npm run analyze-clearco-ui` to generate all component data
2. Review and enhance the generated YAML files
3. Create basic roadmap page to display the data
4. Configure Decap CMS for team editing

### For Ongoing Updates:
1. Team members update component status via Decap CMS
2. When new components are added to ClearCo UI:
   - Run `npm run update-roadmap` to detect them
   - Manually enhance the generated entry
3. Regular reviews to update completeness percentages

---

## 💡 Tips & Best Practices

1. **Start Simple**: Get the basic table view working before adding interactivity
2. **Incremental Enhancement**: Add filtering, then sorting, then Kanban
3. **Team Collaboration**: Use Decap CMS to enable non-developers to update status
4. **Regular Updates**: Run the analysis script periodically to catch new components
5. **Manual Review**: Always review auto-generated data for accuracy

---

## 🐛 Troubleshooting

### Script Errors:
- Ensure `js-yaml` is installed: `npm install`
- Check that `@clearcompany/clearco-ui` is in node_modules
- Verify file paths in scripts match your directory structure

### Data Not Showing:
- Check that YAML files are valid (run through a YAML validator)
- Ensure `_data/roadmapData.js` is loading files correctly
- Check Eleventy build output for errors

### CMS Not Working:
- Verify `admin/config.yml` syntax
- Check that all field names match your YAML structure
- Test locally with `npx decap-server`

---

## 📚 Additional Resources

- [Eleventy Data Files](https://www.11ty.dev/docs/data-global/)
- [Decap CMS Configuration](https://decapcms.org/docs/configuration-options/)
- [Mantine Documentation](https://mantine.dev/)
- [js-yaml Documentation](https://github.com/nodeca/js-yaml)

---

## 🎉 Next Steps

1. **Immediate**: Create basic roadmap page (Phase 4)
2. **This Week**: Run analysis, configure CMS
3. **Next Sprint**: Build interactive features
4. **Future**: Add charts, dashboards, automation

**Estimated Total Remaining**: 12-20 hours for full implementation
**MVP Estimate**: 4-6 hours (basic page + CMS + analysis)

---

**Last Updated**: 2025-01-08
**Status**: Foundation Complete - Ready for Page Implementation
