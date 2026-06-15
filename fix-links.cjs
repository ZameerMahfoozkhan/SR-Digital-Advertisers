const fs = require('fs');
const files = ['index.html', 'about.html', 'contact.html', 'portfolio.html', 'blog.html', 'careers.html', 'generate-pages.mjs'];
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/<a href="\/services\/seo\.html">Services<\/a>/g, '<a href="/services.html">Services</a>');
  fs.writeFileSync(f, content);
  console.log(`Updated ${f}`);
});
