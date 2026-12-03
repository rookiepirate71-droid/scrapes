const fs = require('fs');
const pages = [
  ['index', 'https://www.ether.dev/'],
  ['contact', 'https://www.ether.dev/contact/'],
  ['blogs_introducing-ether', 'https://www.ether.dev/blogs/introducing-ether/'],
  ['policies_terms', 'https://www.ether.dev/policies/terms/'],
  ['policies_privacy', 'https://www.ether.dev/policies/privacy/'],
];
(async () => {
  for (const [name, url] of pages) {
    try {
      const r = await fetch('http://playwright-service:3000/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, wait_after_load: 9000, timeout: 90000, check_selector: 'body' }),
      });
      const j = await r.json();
      const html = j.content || '';
      fs.writeFileSync(`/out/${name}.dom.html`, html);
      console.log('OK', name, html.length, 'loader?', html.includes('ether-loader'));
    } catch (e) {
      console.log('FAIL', name, e.message);
    }
  }
})();
