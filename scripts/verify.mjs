import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { manuals } from '../src/data/manuals.js';

const base = (process.env.PAGES_BASE ?? '').replace(/\/$/, '');

async function htmlFiles(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const path = join(folder, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith('.html') ? [path] : [];
  }));
  return files.flat();
}

const pages = new Map(await Promise.all((await htmlFiles('dist')).map(async file => [
  base + '/' + relative('dist', file).replace(/index\.html$/, ''),
  await readFile(file, 'utf8'),
])));

const route = path => base + '/' + path;
const guide = 'guia/';
const doorOne = 'manuales/patacona-1/';
const doorNine = 'manuales/patacona-9/';
const faq = guide + 'preguntas-frecuentes/';
const places = JSON.parse(await readFile('src/data/restaurants.json', 'utf8'));
const neighbourhoods = JSON.parse(await readFile('src/data/neighbourhoods.json', 'utf8'));
for (const path of ['', guide, doorOne, doorNine, faq, ...['restaurantes', 'barrios', 'playas', 'museos', 'mercados', 'actividades', 'eventos', 'transporte'].map(slug => guide + slug + '/')]) {
  assert(pages.has(route(path)), `Missing ${path}`);
}

for (const [pathname, html] of pages) {
  assert.match(html, /<meta name="robots" content="noindex,nofollow"/, pathname);
  assert.doesNotMatch(html, /<iframe/i, pathname);
  for (const [tag, href] of [...html.matchAll(/(<a\b[^>]*\bhref="([^"]*)"[^>]*>)/g)].map(([, tag, href]) => [tag, href])) {
    if (/^(tel:|mailto:)/.test(href)) continue;
    if (!href.startsWith('#')) {
      assert.match(tag, /target="_blank"/, `${pathname}: ${href}`);
      assert.match(tag, /rel="noopener noreferrer"/, `${pathname}: ${href}`);
    }
    const url = new URL(href.replaceAll('&amp;', '&').replaceAll('&#38;', '&'), 'https://test.invalid' + pathname);
    if (url.origin !== 'https://test.invalid') continue;
    const target = pages.get(url.pathname);
    assert(target, `${pathname}: missing page ${href}`);
    if (url.hash) assert(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${pathname}: missing anchor ${href}`);
    if (url.pathname.includes('/manuales/')) assert.equal(url.pathname, pathname, `${pathname}: links to another manual`);
  }
}
for (const manual of [doorOne, doorNine]) {
  const html = pages.get(route(manual));
  assert(html.includes(`href="${route(guide)}"`) && html.includes(`href="${route(faq)}"`));
  assert.match(html, /<dt>Check-in<\/dt><dd>16:00–20:00<\/dd>/, manual);
}
const wifiDetails = /<dl[^>]*\bdata-wifi-details[^>]*>[\s\S]*?<\/dl>/;
const arrivalDetails = /<div[^>]*\bdata-arrival-details[^>]*>[\s\S]*?<\/div>/;
const sharedContent = html => html.replace(wifiDetails, '').replace(arrivalDetails, '');
for (const id of ['check-in', 'wi-fi-and-essentials', 'swimming-pool', 'house-rules', 'check-out']) {
  const section = new RegExp(`<section[^>]*\\bid="${id}"[\\s\\S]*?<\\/section>`);
  const one = pages.get(route(doorOne)).match(section)?.[0];
  const nine = pages.get(route(doorNine)).match(section)?.[0];
  assert(one && nine, `Both manuals must contain ${id}`);
  assert(sharedContent(nine) === sharedContent(one), `Both manuals must share the common ${id} content`);
}
for (const { door, arrival, wifi } of manuals) {
  const path = route(`manuales/patacona-${door}/`);
  const manual = pages.get(path);
  const directions = manual.match(arrivalDetails)?.[0];
  for (const step of [`Bloque ${arrival.block}`, `Escalera ${arrival.staircase}`, `floor ${arrival.floor}`, `Puerta ${door}`]) {
    assert(directions?.includes(`<strong>${step}</strong>`), `Patacona ${door} is missing the arrival step: ${step}`);
  }
  const details = manual.match(wifiDetails)?.[0];
  for (const value of [...wifi.networks, wifi.password]) {
    assert(details?.includes(value), `Patacona ${door} is missing a Wi-Fi detail`);
    for (const [pathname, html] of pages) {
      assert(pathname === path || !html.includes(value), `Patacona ${door} Wi-Fi details appear on ${pathname}`);
    }
  }
}
const countCards = (html) => (html.match(/\bdata-restaurant\b/g) ?? []).length;
assert.equal(countCards(pages.get(route(guide + 'restaurantes/'))), places.length);
for (const area of neighbourhoods) {
  const html = pages.get(route(guide + 'barrios/' + area.slug + '/'));
  assert(html, `Missing ${area.slug}`);
  const expected = places.filter(place => place.zone === area.slug);
  assert.equal(countCards(html), expected.length, area.slug);
  assert(html.includes('?zona=' + area.slug));
  assert(!places.some(place => !neighbourhoods.some(area => area.slug === place.zone)));
}
console.log(`Verified ${pages.size} pages and ${places.length} restaurant listings.`);
