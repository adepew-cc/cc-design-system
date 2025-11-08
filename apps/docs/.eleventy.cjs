const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
const markdownItAttrs = require("markdown-it-attrs");

module.exports = function(eleventyConfig) {
  // Plugins
  eleventyConfig.addPlugin(syntaxHighlight);

  // Markdown configuration
  const md = markdownIt({
    html: true,
    linkify: true,
    typographer: true
  }).use(markdownItAttrs);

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

  // Custom filters
  eleventyConfig.addFilter("date", (dateObj) => {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  // Shortcodes for common components
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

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
