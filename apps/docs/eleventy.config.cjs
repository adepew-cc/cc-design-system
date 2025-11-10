const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
const markdownItAttrs = require("markdown-it-attrs");
const vitePlugin = require("@11ty/eleventy-plugin-vite");
const componentShortcodesPlugin = require("../../packages/eleventy-plugin-component-shortcodes/.eleventy.cjs");

module.exports = async function(eleventyConfig) {
  // Plugins
  eleventyConfig.addPlugin(syntaxHighlight);

  // Component shortcodes plugin
  await eleventyConfig.addPlugin(componentShortcodesPlugin);

  // Markdown configuration
  const md = markdownIt({
    html: true,
    linkify: true,
    typographer: true
  }).use(markdownItAttrs);

  // Add custom HTML blocks that markdown should NOT wrap in <p> tags
  // This tells markdown-it to treat <is-land> as a block-level element
  md.block.ruler.before('html_block', 'is_land_block', function(state, startLine) {
    const pos = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];

    // Check if line starts with <is-land
    if (pos + 8 > max) return false;
    const marker = state.src.slice(pos, pos + 8);
    if (marker !== '<is-land') return false;

    // Find the closing tag
    const start = pos;
    let nextLine = startLine;
    let auto_closed = false;

    for (;;) {
      nextLine++;
      if (nextLine >= state.lineMax) break;

      const lineText = state.src.slice(state.bMarks[nextLine] + state.tShift[nextLine], state.eMarks[nextLine]);
      if (lineText.indexOf('</is-land>') !== -1) {
        auto_closed = true;
        nextLine++;
        break;
      }
    }

    if (!auto_closed) return false;

    const oldParent = state.parentType;
    const oldLineMax = state.lineMax;
    state.parentType = 'root';

    // Create token
    const token = state.push('html_block', '', 0);
    token.map = [startLine, nextLine];
    token.content = state.getLines(startLine, nextLine, state.blkIndent, false);

    state.parentType = oldParent;
    state.line = nextLine;

    return true;
  });

  eleventyConfig.setLibrary("md", md);

  // Enable passthrough during serve
  eleventyConfig.setServerPassthroughCopyBehavior("passthrough");

  // Pass through assets (NOTE: Passthrough copy not working in 11ty 3.1.2, using build script workaround instead)
  // eleventyConfig.addPassthroughCopy("public/css");
  // eleventyConfig.addPassthroughCopy("public/js");
  // eleventyConfig.addPassthroughCopy("public/images");
  // eleventyConfig.addPassthroughCopy("admin/config.yml");

  // Watch targets for live reload
  eleventyConfig.addWatchTarget("public/css/");
  eleventyConfig.addWatchTarget("public/js/");

  // Collections
  eleventyConfig.addCollection("blogPosts", function(collectionApi) {
    // Filter by input path - more reliable than tags
    const posts = collectionApi.getAll().filter(item => {
      return item.inputPath.includes("/posts/") && item.inputPath.endsWith(".md");
    });
    return posts.sort((a, b) => b.date - a.date);
  });

  // Custom filters
  const dateFilter = (dateObj) => {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  eleventyConfig.addFilter("date", dateFilter);
  eleventyConfig.addNunjucksFilter("date", dateFilter);

  eleventyConfig.addFilter("excerpt", (content) => {
    const text = content.replace(/<[^>]*>/g, ''); // Strip HTML tags
    return text.substring(0, 200) + (text.length > 200 ? '...' : '');
  });

  // Shortcodes for common components
  const yearShortcode = () => `${new Date().getFullYear()}`;
  eleventyConfig.addShortcode("year", yearShortcode);
  eleventyConfig.addLiquidShortcode("year", yearShortcode);
  eleventyConfig.addNunjucksShortcode("year", yearShortcode);

  // Vite plugin for bundling Preact island components (add AFTER shortcodes)
  // TEMPORARILY DISABLED FOR DEBUGGING
  // eleventyConfig.addPlugin(vitePlugin, {
  //   viteOptions: {
  //     configFile: "./vite.config.js"
  //   }
  // });

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
};
