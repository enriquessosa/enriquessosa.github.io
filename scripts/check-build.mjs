// Check the deployed output without adding a test framework.
import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const projectRoutes = (await readdir('dist/projects', { withFileTypes: true }))
  .filter(entry => entry.isDirectory())
  .map(entry => `/projects/${entry.name}/`);
const routes = ['/', '/about/', '/projects/', ...projectRoutes];
const featured = ['homelab', 'nixos', 'pulse', 'atlas', 'drift'];
for (const slug of [...featured, 'immich', 'echolocal', 'reliability', 'local-ai']) {
  assert(projectRoutes.includes(`/projects/${slug}/`), `Missing project: ${slug}`);
}
const repositories = ['pulse-systemd', 'atlas', 'drift'].map((repo) => `https://github.com/enriquessosa/${repo}`);
const titles = new Set();
for (const route of routes) {
  const html = await readFile(join('dist', route, 'index.html'), 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), `${route}: missing or duplicate title`);
  titles.add(title);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${route}: expected one h1`);
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert(html.includes(`rel="canonical" href="https://enriquessosa.github.io${route}"`));
  assert.match(html, /<nav aria-label="Main navigation"/);
  assert.match(html, /href="#main"/);
  assert.match(html, /<main id="main"/);
  assert(!/<script\b/.test(html), `${route}: unexpected browser JavaScript`);
  for (const [anchor, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)) {
    if (href.startsWith('https://github.com/')) {
      assert.match(anchor, /target="_blank"/, route);
      assert.match(anchor, /rel="noopener noreferrer"/, route);
    } else {
      assert.doesNotMatch(anchor, /target="_blank"/, route);
    }
  }
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('#')) {
      assert(html.includes(`id="${href.slice(1)}"`), `${route}: broken fragment ${href}`);
    } else if (href.startsWith('/')) {
      const [path, fragment] = href.split('#');
      const file = join('dist', path, path.endsWith('/') ? 'index.html' : '');
      await access(file);
      if (fragment) {
        const target = await readFile(file, 'utf8');
        assert(target.includes(`id="${fragment}"`), `${route}: broken fragment ${href}`);
      }
    } else {
      assert(href === `https://enriquessosa.github.io${route}` || href === 'https://github.com/enriquessosa' || repositories.includes(href), `${route}: unexpected external link ${href}`);
    }
  }
  if (route === '/' || route === '/projects/') {
    if (route === '/projects/') {
      for (const project of projectRoutes) assert(html.includes(`href="${project}"`), `Missing link: ${project}`);
    }
    const positions = featured.map((slug) => html.indexOf(`href="/projects/${slug}/"`));
    assert(positions.every((position, index) => position >= 0 && (index === 0 || position > positions[index - 1])), 'Project order');
    for (const repo of repositories) assert(html.includes(`href="${repo}"`));
  }
  console.log(`PASS ${route}`);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length, 'Sitemap route count');
for (const route of routes) assert(sitemap.includes(`<loc>https://enriquessosa.github.io${route}</loc>`));
console.log('PASS internal links, external link allowlist, metadata, landmarks, project order, sitemap, and zero client scripts');
