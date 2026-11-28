import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
}

function expectIncludes(path, needles) {
  const html = read(path);
  for (const needle of needles) {
    assert.ok(html.includes(needle), `${path} missing: ${needle}`);
  }
  return html;
}

expectIncludes('dist/index.html', [
  'Justin Toomey',
  'Recent writing',
  'Featured sites',
  'The page is the product',
  'Bring a link, leave a link',
  'Decide the temperature first',
  'Sample project: a bookstore site',
  'Sample project: a concert series',
  'Sample project: a one-person studio',
  'They are labeled.',
]);

expectIncludes('dist/blog/index.html', [
  '>Blog<',
  'The page is the product',
  'Bring a link, leave a link',
  'Decide the temperature first',
  'Sample',
]);

expectIncludes('dist/blog/the-page-is-the-product/index.html', [
  'The page is the product',
  'Sample post.',
  'not a published piece',
  'If the page has nothing to say',
]);

expectIncludes('dist/blog/bring-a-link/index.html', [
  'Bring a link, leave a link',
  'Sample post.',
  'href="/rss.xml"',
  'Daring Fireball',
]);

expectIncludes('dist/blog/decide-the-temperature/index.html', [
  'Decide the temperature first',
  'Sample post.',
  'Temperature first',
  'They are not clients',
]);

expectIncludes('dist/work/index.html', [
  'not clients',
  'Sample project: a bookstore site',
  'invented premise',
  'id="bookstore"',
  'id="concerts"',
  'id="studio"',
]);

const about = expectIncludes('dist/about/index.html', [
  'Sample résumé',
  'not an employment history',
  'Sample employer — replace this',
  'Sample skill:',
  'Sample selected work',
]);

for (const forbidden of ['Google', 'Apple', 'Microsoft', 'Meta', 'Amazon']) {
  assert.equal(about.includes(forbidden), false, `about page should not name ${forbidden}`);
}

expectIncludes('dist/rss.xml', [
  'The page is the product (sample)',
  'Bring a link, leave a link (sample)',
  'Decide the temperature first (sample)',
]);

expectIncludes('dist/404.html', ['Page not found']);
expectIncludes('dist/sitemap-index.xml', ['sitemap']);

console.log('verify-build: ok');
