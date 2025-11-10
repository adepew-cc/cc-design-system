/**
 * Documentation Shortcodes Library
 * Common shortcodes for documentation sites (alerts, callouts, tabs, code blocks, etc.)
 */

import { registerPairedShortcode, wrapInContainer, escapeHtml } from './paired-helpers.js';

/**
 * Alert shortcode
 * Usage: {% alert type="info" %}Alert content{% endalert %}
 */
function alertShortcode(content, type = 'info', title = '') {
  const iconMap = {
    info: '&#x2139;',
    warning: '&#x26A0;',
    error: '&#x26D4;',
    success: '&#x2705;'
  };

  const icon = iconMap[type] || iconMap.info;
  const titleHtml = title ? `<strong>${escapeHtml(title)}</strong> ` : '';

  return wrapInContainer(
    `<span class="alert-icon">${icon}</span><div class="alert-content">${titleHtml}${content}</div>`,
    { class: ['alert', `alert-${type}`], attrs: { role: 'alert' } }
  );
}

/**
 * Callout shortcode
 * Usage: {% callout title="Note" %}Callout content{% endcallout %}
 */
function calloutShortcode(content, title = '', type = 'default') {
  const titleHtml = title ? `<div class="callout-title">${escapeHtml(title)}</div>` : '';

  return wrapInContainer(
    `${titleHtml}<div class="callout-content">${content}</div>`,
    { class: ['callout', `callout-${type}`] }
  );
}

/**
 * Code block shortcode with copy button
 * Usage: {% code lang="javascript" %}code here{% endcode %}
 */
function codeShortcode(content, lang = '', filename = '') {
  const language = lang ? ` language-${lang}` : '';
  const filenameHtml = filename ? `<div class="code-filename">${escapeHtml(filename)}</div>` : '';
  const copyButton = '<button class="code-copy-btn" aria-label="Copy code">Copy</button>';

  return wrapInContainer(
    `${filenameHtml}<div class="code-header">${copyButton}</div><pre><code class="code-block${language}">${escapeHtml(content.trim())}</code></pre>`,
    { class: 'code-container' }
  );
}

/**
 * Demo container shortcode
 * Usage: {% demo %}Demo content{% enddemo %}
 */
function demoShortcode(content, title = '') {
  const titleHtml = title ? `<div class="demo-title">${escapeHtml(title)}</div>` : '';

  return wrapInContainer(
    `${titleHtml}<div class="demo-preview">${content}</div>`,
    { class: 'demo-container' }
  );
}

/**
 * Tabs container shortcode
 * Usage: {% tabs %}...{% endtabs %}
 */
function tabsShortcode(content, defaultTab = '0') {
  return wrapInContainer(content, {
    class: 'tabs-container',
    attrs: { 'data-default-tab': defaultTab }
  });
}

/**
 * Individual tab shortcode
 * Usage: {% tab title="Tab 1" %}Tab content{% endtab %}
 */
function tabShortcode(content, title = 'Tab', id = '') {
  const tabId = id || title.toLowerCase().replace(/\s+/g, '-');

  return `
    <div class="tab-item" data-tab-id="${tabId}">
      <button class="tab-button" data-tab="${tabId}">${escapeHtml(title)}</button>
      <div class="tab-content" id="tab-${tabId}">${content}</div>
    </div>`.trim();
}

/**
 * Details/Summary (collapsible) shortcode
 * Usage: {% details summary="Click to expand" %}Hidden content{% enddetails %}
 */
function detailsShortcode(content, summary = 'Details', open = false) {
  const openAttr = open ? ' open' : '';

  return `<details${openAttr}><summary>${escapeHtml(summary)}</summary><div class="details-content">${content}</div></details>`;
}

/**
 * Grid container shortcode
 * Usage: {% grid cols="3" %}...{% endgrid %}
 */
function gridShortcode(content, cols = '2', gap = 'md') {
  return wrapInContainer(content, {
    class: ['grid-container', `grid-cols-${cols}`, `gap-${gap}`]
  });
}

/**
 * Card shortcode for content organization
 * Usage: {% card title="Card Title" %}Card content{% endcard %}
 */
function cardShortcode(content, title = '', footer = '') {
  const titleHtml = title ? `<div class="card-header"><h3 class="card-title">${escapeHtml(title)}</h3></div>` : '';
  const footerHtml = footer ? `<div class="card-footer">${footer}</div>` : '';

  return wrapInContainer(
    `${titleHtml}<div class="card-body">${content}</div>${footerHtml}`,
    { class: 'card' }
  );
}

/**
 * Badge shortcode
 * Usage: {% badge type="success" %}New{% endbadge %}
 */
function badgeShortcode(content, type = 'default', size = 'md') {
  return wrapInContainer(content, {
    tag: 'span',
    class: ['badge', `badge-${type}`, `badge-${size}`]
  });
}

/**
 * Register all documentation shortcodes
 */
export function registerDocShortcodes(eleventyConfig, options = {}) {
  const {
    alert = true,
    callout = true,
    code = true,
    demo = true,
    tabs = true,
    details = true,
    grid = true,
    card = true,
    badge = true
  } = options;

  if (alert) registerPairedShortcode(eleventyConfig, 'alert', alertShortcode);
  if (callout) registerPairedShortcode(eleventyConfig, 'callout', calloutShortcode);
  if (code) registerPairedShortcode(eleventyConfig, 'code', codeShortcode);
  if (demo) registerPairedShortcode(eleventyConfig, 'demo', demoShortcode);
  if (tabs) {
    registerPairedShortcode(eleventyConfig, 'tabs', tabsShortcode);
    registerPairedShortcode(eleventyConfig, 'tab', tabShortcode);
  }
  if (details) registerPairedShortcode(eleventyConfig, 'details', detailsShortcode);
  if (grid) registerPairedShortcode(eleventyConfig, 'grid', gridShortcode);
  if (card) registerPairedShortcode(eleventyConfig, 'card', cardShortcode);
  if (badge) registerPairedShortcode(eleventyConfig, 'badge', badgeShortcode);
}
