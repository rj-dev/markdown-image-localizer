const fs = require('fs').promises;

/**
 * Reads a file content as UTF-8
 */
const readFile = async (filePath) => {
  return await fs.readFile(filePath, 'utf-8');
};

/**
 * Writes content to a file
 */
const writeFile = async (filePath, content) => {
  await fs.writeFile(filePath, content, 'utf-8');
};

module.exports = { readFile, writeFile };