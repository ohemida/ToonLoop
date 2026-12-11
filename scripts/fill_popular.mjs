// Toondle's last clue (guess 22) names the cartoon's best-known character: the top-billed role from TMDB
// (films: billing order, series: most episodes). Generic roles ("Additional voices", "Narrator", "Kid #2") are
// skipped; without TMDB credits the first portrait's name is used. A cartoon with no known character gets no name
// rather than its masked title. Reads the TMDB build cache of scripts/build_toon_pool.mjs.
//   node scripts/fill_popular.mjs   (then node scripts/split_pool.mjs)
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const details = JSON.parse(await readFile(path.join(root, '.runtime/pool-build/details.json'), 'utf8')).filter(Boolean);
const byId = new Map(details.map((d) => [(d.kind === 'tv' ? 'tv-' : 'mv-') + d.id, d]));
const file = path.join(root, 'data/pool.json');
const raw = await readFile(file, 'utf8');
const pool = JSON.parse(raw);
const GENERIC = /^(additional|various|narrator|himself|herself|themselves|self|voice|uncredited|ensemble|announcer|singer|crowd|kid|boy|girl|man|woman|host|guest|cast|chorus|background|townsperson|citizen|extra)\b/i;
function topRole(d) {
  const roles =
    d.kind === 'tv'
      ? (d.aggregate_credits?.cast || [])
          .sort((a, b) => b.total_episode_count - a.total_episode_count)
          .map((c) => (c.roles || []).sort((a, b) => b.episode_count - a.episode_count)[0]?.character)
      : (d.credits?.cast || []).sort((a, b) => a.order - b.order).map((c) => c.character);
  return roles
    .map((name) =>
      String(name || '')
        .replace(/\((voice|uncredited|singing voice|archive footage)[^)]*\)/gi, '')
        .split(/\s+\/\s+|;/)[0]
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .find((name) => name.length > 1 && !GENERIC.test(name) && !/#\d|\d{2,}/.test(name));
}
const count = {portrait: 0, tmdb: 0, none: 0};
for (const e of pool.anime) {
  let name = byId.has(e.id) ? topRole(byId.get(e.id)) : null,
    from = 'tmdb';
  if (!name) {
    name = e.characters?.[0]?.name;
    from = 'portrait';
  }
  if (name) e.popularCharacter = name;
  else delete e.popularCharacter;
  count[name ? from : 'none']++;
}
await writeFile(file, JSON.stringify(pool) + (raw.endsWith('\n') ? '\n' : ''));
console.log(count);
