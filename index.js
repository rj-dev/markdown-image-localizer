const { program } = require('commander');
const { readFile, writeFile } = require('./src/utils/file-helper');
const { processMarkdown } = require('./src/core/processor');
const path = require('path');
const fs = require('fs');

program
  .version('1.0.0')
  .description('Download remote images from Markdown and localize them')
  .argument('<file>', 'Markdown file to process')
  .action(async (file) => {
    try {
      const filePath = path.resolve(file);
      const targetDir = path.join(process.cwd(), 'images');

      // Garantir que a pasta images existe
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir);
      }

      const content = await readFile(filePath);
      const updatedContent = await processMarkdown(content, targetDir);
      
      await writeFile(filePath, updatedContent);
      console.log('\n✨ Done! Your markdown is now local-friendly.');
    } catch (error) {
      console.error('Error:', error.message);
    }
  });

program.parse(process.argv);