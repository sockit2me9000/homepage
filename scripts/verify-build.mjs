import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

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

function expectAbsent(path, html, needles) {
  for (const needle of needles) {
    assert.equal(html.includes(needle), false, `${path} should not include ${needle}`);
  }
}

const home = expectIncludes('dist/index.html', [
  'Justin Toomey',
  'I build software at two scales.',
  'FlightSafety',
  'draftable.fun',
  'forkingpaths.net',
  'Builds',
  'The Stream',
  'The page is the product',
  'Bring a link, leave a link',
  'Decide the temperature first',
  'Sample link: the point of a blurb',
  'Sample',
]);
expectAbsent('index', home, ['bookstore', 'concert series', 'one-person studio', 'NetJets']);

const stream = expectIncludes('dist/blog/index.html', [
  '>Stream<',
  'The page is the product',
  'Bring a link, leave a link',
  'Decide the temperature first',
  'Sample link: the point of a blurb',
  'Sample',
]);
expectAbsent('stream', stream, ['>Blog<']);

expectIncludes('dist/blog/the-page-is-the-product/index.html', [
  'The page is the product',
  'Sample post.',
  'not a published piece',
  'If the page has nothing to say',
]);

expectIncludes('dist/blog/bring-a-link/index.html', [
  'Bring a link, leave a link',
  'Sample post.',
  'href="../../rss.xml"',
  'Daring Fireball',
]);

expectIncludes('dist/blog/decide-the-temperature/index.html', [
  'Decide the temperature first',
  'Sample post.',
  'Temperature first',
  'They are not clients',
]);

expectIncludes('dist/blog/sample-link-blurb/index.html', [
  'Sample link.',
  'not a published note',
  'https://daringfireball.net/',
]);

const work = expectIncludes('dist/work/index.html', [
  'draftable.fun',
  'forkingpaths.net',
  'FlightSafety',
  'id="draftable"',
  'id="forking-paths"',
  'id="flightsafety"',
  'not a client project',
  'Enterprise',
]);
expectAbsent('work', work, ['bookstore', 'invented premise', 'Sample project']);

const about = expectIncludes('dist/about/index.html', [
  'Record',
  'not an employment history',
  'FlightSafety',
  'draftable.fun',
  'forkingpaths.net',
]);

const record = about.slice(about.indexOf('<main'));
for (const forbidden of ['Google', 'Apple', 'Microsoft', 'Meta', 'Amazon', 'NetJets', 'Sample employer', 'Sample skill']) {
  assert.equal(record.includes(forbidden), false, `about page should not name ${forbidden}`);
}

expectIncludes('dist/rss.xml', [
  '<link>https://sockit2me9000.github.io/homepage/</link>',
  'The page is the product (sample)',
  'Bring a link, leave a link (sample)',
  'Decide the temperature first (sample)',
  'Sample link: the point of a blurb (sample)',
]);

expectIncludes('dist/404.html', ['Not in the index']);
expectIncludes('dist/sitemap-index.xml', ['sitemap']);
expectIncludes('dist/index.html', ['href="/homepage/"', 'href="/homepage/blog/"']);
assert.equal(existsSync(new URL('../dist/.nojekyll', import.meta.url)), true, 'dist/.nojekyll is missing');

console.log('verify-build: ok');
