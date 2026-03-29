const { findImages } = require('./parser');
const { downloadImage } = require('./downloader');
const path = require('path');

/**
 * Orchestrates the search, download, and replacement of image URLs
 */
const processMarkdown = async (content, targetDir) => {
  const imageUrls = findImages(content);
  let updatedContent = content;

  console.log(`Found ${imageUrls.length} remote images. Starting download process...`);

  for (const url of imageUrls) {
    const localPath = await downloadImage(url, targetDir);
    
    if (localPath) {
      const fileName = path.basename(localPath);
      // Replace remote URL with local relative path
      const localUrl = `./images/${fileName}`;
      
      // Using split/join to replace all occurrences of the same URL
      updatedContent = updatedContent.split(url).join(localUrl);
      console.log(`✅ Success: ${fileName} localized.`);
    } else {
      console.log(`❌ Skipped: Could not download ${url}`);
    }
  }

  return updatedContent;
};

module.exports = { processMarkdown };