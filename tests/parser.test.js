const { findImages } = require('../src/core/parser');

describe('Parser Core Logic', () => {
  
  test('should find a single remote image URL in markdown text', () => {
    const markdown = 'Here is an image: ![alt text](https://example.com/photo.jpg)';
    const result = findImages(markdown);
    
    expect(result).toHaveLength(1);
    expect(result[0]).toBe('https://example.com/photo.jpg');
  });

  test('should find multiple unique remote image URLs', () => {
    const markdown = `
      ![img1](https://site.com/1.png)
      Some text in between...
      ![img2](http://other.com/2.gif)
    `;
    const result = findImages(markdown);
    
    expect(result).toHaveLength(2);
    expect(result).toContain('https://site.com/1.png');
    expect(result).toContain('http://other.com/2.gif');
  });

  test('should ignore local images (not starting with http)', () => {
    const markdown = '![local](./images/logo.png) and ![remote](https://site.com/logo.png)';
    const result = findImages(markdown);
    
    expect(result).toHaveLength(1);
    expect(result[0]).toBe('https://site.com/logo.png');
  });

  test('should remove duplicate URLs to avoid redundant downloads', () => {
    const markdown = '![img](https://site.com/a.png) and again ![copy](https://site.com/a.png)';
    const result = findImages(markdown);
    
    expect(result).toHaveLength(1);
  });

  test('should return an empty array if no images are found', () => {
    const markdown = '# Just a title\nNo images here.';
    const result = findImages(markdown);
    
    expect(result).toEqual([]);
  });

});