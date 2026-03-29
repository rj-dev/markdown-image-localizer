const axios = require('axios');
const fs = require('fs');
const path = require('path');

const downloadImage = async (url, targetDir) => {
  try {
    const filename = path.basename(url).split('?')[0]; // Pega o nome do arquivo sem query params
    const targetPath = path.join(targetDir, filename);

    const response = await axios({
      url,
      method: 'GET',
      responseType: 'stream'
    });

    return new Promise((resolve, reject) => {
      const writer = fs.createWriteStream(targetPath);
      response.data.pipe(writer);
      writer.on('finish', () => resolve(targetPath));
      writer.on('error', reject);
    });
  } catch (error) {
    console.error(`Failed to download ${url}: ${error.message}`);
    return null;
  }
};

module.exports = { downloadImage };