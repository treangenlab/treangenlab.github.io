module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  // the ripple classes are added at run time by the MDB script, which is loaded from a CDN, so the scan of _site cannot see them
  safelist: { greedy: [/waves/] },
  skippedContentGlobs: ["_site/assets/**/*.html"],
};
