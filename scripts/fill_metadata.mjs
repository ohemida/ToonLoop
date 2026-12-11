// Fills ToonLoop entries that TMDB left without tags, studio, network or genres from Wikidata:
//   tags   <- genre (P136) and main subject (P921)
//   studio <- production company (P272)
//   source <- original broadcaster (P449), series only
// Reads the TMDB build cache for each entry's Wikidata ID and writes data/pool.json in place.
//   node scripts/fill_metadata.mjs   (then node scripts/split_pool.mjs)
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UA = 'ToonLoop-pool-builder/1.0 (non-commercial quiz)';
const file = path.join(root, 'data/pool.json');
const raw = await readFile(file, 'utf8');
const pool = JSON.parse(raw);
const details = JSON.parse(await readFile(path.join(root, '.runtime/pool-build/details.json'), 'utf8')).filter(Boolean);
const wikidataOf = new Map(details.map((d) => [(d.kind === 'tv' ? 'tv-' : 'mv-') + d.id, d.external_ids?.wikidata_id]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function api(params) {
  for (let t = 1; t <= 6; t++) {
    try {
      const r = await fetch(`https://www.wikidata.org/w/api.php?format=json&${params}`, {headers: {'User-Agent': UA}});
      const text = await r.text();
      if (r.ok) return JSON.parse(text);
    } catch {}
    await sleep(3000 * t);
  }
  throw new Error('Wikidata is not answering.');
}
async function entities(ids, props) {
  const out = {};
  for (let i = 0; i < ids.length; i += 50) {
    Object.assign(out, (await api(`action=wbgetentities&props=${props}&languages=en&ids=${ids.slice(i, i + 50).join('|')}`)).entities);
    await sleep(500);
  }
  return out;
}
const missing = pool.anime.filter((e) => wikidataOf.get(e.id) && (!e.tags.length || !e.studio || !e.source || !e.genres.length));
const items = await entities([...new Set(missing.map((e) => wikidataOf.get(e.id)))], 'claims');
const values = (item, p) => (item?.claims?.[p] || []).map((c) => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
const labelIds = new Set();
for (const item of Object.values(items)) for (const p of ['P136', 'P921', 'P272', 'P449']) values(item, p).forEach((id) => labelIds.add(id));
const labels = await entities([...labelIds], 'labels');
const label = (id) => labels[id]?.labels?.en?.value || '';
const cap = (s) => s.replace(/^\w/, (c) => c.toUpperCase());
// Wikidata genres that only repeat that this is a cartoon say nothing in Toondle.
const NOISE = /^(animated|animation|cartoon|television series|television program|film|animated (television )?series|children's television series|traditional animation|computer animation|3d|2d)$/i;
const counts = {tags: 0, studio: 0, source: 0};
for (const e of missing) {
  const item = items[wikidataOf.get(e.id)];
  if (!item) continue;
  if (!e.tags.length) {
    const tags = [...new Set([...values(item, 'P136'), ...values(item, 'P921')].map(label).filter((l) => l && !NOISE.test(l)).map(cap))].slice(0, 6);
    if (tags.length) (e.tags = tags), counts.tags++;
  }
  if (!e.studio) {
    const studio = values(item, 'P272').map(label).find(Boolean);
    if (studio) (e.studio = studio), counts.studio++;
  }
  if (!e.source && e.id.startsWith('tv-')) {
    const network = values(item, 'P449').map(label).find(Boolean);
    if (network) (e.source = network), counts.source++;
  }
}
await writeFile(file, JSON.stringify(pool) + (raw.endsWith('\n') ? '\n' : ''));
const left = (fn) => pool.anime.filter(fn).length;
console.log(`filled tags ${counts.tags}, studios ${counts.studio}, networks ${counts.source}; still missing: tags ${left((e) => !e.tags.length)}, studio ${left((e) => !e.studio)}, network ${left((e) => !e.source)}`);
