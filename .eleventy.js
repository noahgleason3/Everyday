
module.exports = function (eleventyConfig) {
  // make sure styles and images get copied to _site
  eleventyConfig.addPassthroughCopy("styles");
  eleventyConfig.addPassthroughCopy("images");

  // shortcode used on index.liquid
  eleventyConfig.addShortcode("thingCard", function(name, desc, img, url) {
    return `
      <article class="thing-card">
        ${img ? `<img src="${img}" alt="${name}">` : ""}
        <h2><a href="${url}">${name}</a></h2>
        <p>${desc}</p>
      </article>
    `;
  });

  return {
    dir: {
      input: ".",          // you're using files from the root (index.liquid is here)
      includes: "_includes",
      output: "_site"
    }
  };
};