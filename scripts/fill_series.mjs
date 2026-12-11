// Franchises for ToonLoop: a film and its show, sequels and spin-offs accept each other's titles as a correct answer
// (Scooby-Doo the movie also accepts "Scooby-Doo, Where Are You!"). Each cartoon gets `seriesTitles`, the titles that
// count for it. Two cartoons match when they share a TMDB collection (Toy Story 1–4) or when the core name of one
// (its title before a subtitle or sequel number) appears in the other's title: as whole words when the core has two
// or more words ("Scooby-Doo", "Total Drama"), and only at the start for a one-word core ("Shrek" → "Shrek 2", but
// "Brave" never matches "Batman: The Brave and the Bold"). Matching is pairwise, so crossovers do not chain
// franchises together.
//   node scripts/fill_series.mjs [N]   (prints the N largest groups; then node scripts/split_pool.mjs)
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'data/pool.json');
const raw = await readFile(file, 'utf8');
const pool = JSON.parse(raw);
const details = JSON.parse(await readFile(path.join(root, '.runtime/pool-build/details.json'), 'utf8')).filter(Boolean);
const collectionOf = new Map(details.map((d) => [(d.kind === 'tv' ? 'tv-' : 'mv-') + d.id, d.belongs_to_collection?.id]));

const ARTICLE = new Set(['the', 'a', 'an']);
const words = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
const strip = (w) => (ARTICLE.has(w[0]) ? w.slice(1) : w);
// Core name: the title before a subtitle or a sequel number, without a leading article.
const core = (title) => {
  let w = strip(words(String(title).split(/\s*(?::|!|\?|,|\s-\s|\s–\s|\(|\bthe movie\b)\s*/i)[0]));
  while (w.length > 1 && /^(\d+|ii|iii|iv|v|vi)$/.test(w.at(-1))) w = w.slice(0, -1);
  return w;
};
// One-word core names too generic to define a franchise.
const GENERIC = new Set(['planet', 'dinosaur', 'robots', 'dragons', 'house', 'christmas', 'halloween', 'monsters', 'heroes', 'adventures', 'legend', 'legends', 'tales', 'magic', 'secret', 'super', 'space', 'animals', 'family', 'friends', 'kids', 'world', 'night', 'home', 'king', 'queen', 'princess', 'brave', 'cars', 'up', 'arthur']);
const containsRun = (hay, needle) => {
  for (let i = 0; i + needle.length <= hay.length; i++) if (needle.every((w, j) => hay[i + j] === w)) return true;
  return false;
};
const startsWith = (hay, needle) => needle.every((w, j) => hay[j] === w);
const info = pool.anime.map((e) => ({e, all: strip(words(e.title)), core: core(e.title), collection: collectionOf.get(e.id)}));
// Does a's core name point at b?
const names = (a, b) => {
  const c = a.core;
  if (c.length >= 2) return c.join('').length >= 5 && containsRun(b.all, c);
  return c.length === 1 && c[0].length >= 4 && !GENERIC.has(c[0]) && startsWith(b.all, c);
};
let linked = 0;
const sizes = [];
for (const a of info) {
  const related = info.filter((b) => b !== a && ((a.collection && a.collection === b.collection) || names(a, b) || names(b, a)));
  delete a.e.series;
  if (related.length) {
    a.e.seriesTitles = related.map((b) => b.e.title);
    linked++;
    sizes.push([related.length + 1, a.e.title, a.e.seriesTitles]);
  } else delete a.e.seriesTitles;
}
await writeFile(file, JSON.stringify(pool) + (raw.endsWith('\n') ? '\n' : ''));
console.log(`${linked} cartoons accept another title of their franchise`);
for (const [n, title, others] of sizes.sort((a, b) => b[0] - a[0]).slice(0, Number(process.argv[2] || 0)))
  console.log(n, '|', title, '→', others.slice(0, 6).join(' ; '));
