// Localiza todos os padrões de imagem Markdown: ![alt](url)
const findImages = (content) => {
  const regex = /!\[.*?\]\((https?:\/\/.*?)\)/g;
  const matches = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    matches.push(match[1]); // Retorna apenas a URL
  }
  return [...new Set(matches)]; // Remove duplicatas
};

module.exports = { findImages };