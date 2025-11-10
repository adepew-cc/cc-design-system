---
layout: layouts/base.njk
title: Token Impact Dashboard
description: Visualize design token usage across the codebase and measure the impact of token changes.
permalink: /design-system/tokens/impact/
---

# Token Impact Dashboard

This dashboard analyzes your codebase to show where design tokens are being used, helping you understand the impact of token changes before you make them.

## Usage Analysis

<!-- Interactive Impact Dashboard Island -->
<is-land on:visible>
  <div id="token-impact-root" class="component-demo">
    <div class="demo-loading" style="padding: 2rem; text-align: center; color: #666;">
      Loading impact dashboard...
    </div>
  </div>
  <script type="application/json" id="usage-data">
    {{ tokenUsage | dump | safe }}
  </script>
  <script type="module">{% raw %}
    const el = document.getElementById('token-impact-root');
    const dataScript = document.getElementById('usage-data');
    const usageData = dataScript ? JSON.parse(dataScript.textContent) : null;

    import('/js/islands/token-impact-dashboard.js').then(module => {
      const hydrateFunction = module.default || module.hydrateTokenImpactDashboard;
      if (hydrateFunction) {
        hydrateFunction(el, { usageData });
      } else {
        throw new Error('No hydration function found');
      }
    }).catch(err => {
      console.error('Failed to load token impact dashboard:', err);
      el.innerHTML = '<div class="demo-error" style="padding: 2rem; text-align: center; color: #c92a2a;">Failed to load dashboard. Error: ' + err.message + '</div>';
    });
  {% endraw %}</script>
</is-land>

## How to Use This Dashboard

### Understanding the Metrics

**Tokens Used**: Number of design tokens actively used in your codebase. Higher is better—it means your design system is being adopted.

**Total Usages**: How many times tokens are referenced. This shows the "blast radius" of potential changes.

**Files Affected**: Number of files using tokens. Helps estimate refactoring scope.

**Unused Tokens**: Tokens defined but not used. Consider deprecating or documenting these.

### Analyzing Impact

Before changing a token:

1. **Search for the token** using the search box
2. **Check usage count** - High counts mean broad impact
3. **Review affected files** - See which components/pages will change
4. **Identify dependencies** - Understand which features rely on this token

### Filtering Options

- **By Category**: Focus on specific token types (color, spacing, etc.)
- **By Usage**: Sort to find most/least used tokens
- **By Files**: See which tokens are used in many places

### Best Practices

- **High-impact changes**: Tokens with 50+ usages should be changed carefully with thorough testing
- **Medium-impact**: 10-50 usages - test affected components
- **Low-impact**: <10 usages - lower risk, but still review affected files
- **Unused tokens**: Safe to deprecate, but check if they're reserved for future use

## Updating the Data

This dashboard shows a snapshot of token usage. To refresh the data:

```bash
npm run tokens:analyze
```

This scans your codebase and updates the usage statistics. Run this:
- Before major token changes
- After refactoring efforts
- Periodically to track adoption
- Before releases to understand impact

## What Files Are Scanned?

The analyzer scans:
- CSS/SCSS files for `var(--mantine-*)` usage
- JavaScript/JSX/TSX files for inline styles
- Markdown files with embedded styles
- Nunjucks templates with style attributes

It ignores:
- `node_modules/`
- `_site/` (build output)
- `dist/` and `build/` directories
- Coverage reports

## Related Pages

- [Design Tokens Overview](/design-system/design-tokens) - Introduction to our token system
- [Color Tokens](/design-system/tokens/colors) - Visual color reference
- [Token Explorer](/design-system/tokens/explorer) - Search and copy tokens
