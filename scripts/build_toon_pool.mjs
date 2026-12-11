// Builds the cartoon pool: Western animated series and films.
//   TMDB (key)  — selection by number of votes, titles, year, studio, network, rating, genres, keywords, summary,
//                 textless scenes (backdrops / episode stills), textless posters, title logos and the main cast
//   Wikidata    — each show's Fandom wiki (property P4073)
//   Fandom      — character portraits: the page image of each main character on the show's wiki
// Responses are cached in .runtime/pool-build/, so the build can be resumed. Writes data/pool.json; run
// `node scripts/split_pool.mjs` afterwards for the browser copy.
//
//   node scripts/build_toon_pool.mjs [--tv 900] [--movies 600] [--refresh]
//   Needs TMDB_API_KEY. It is never written anywhere.
import {mkdir, readFile, writeFile, rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = path.join(root, '.runtime/pool-build');
const arg = (name, fallback) => {
  const i = process.argv.indexOf('--' + name);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const TV = Number(arg('tv', 900));
const MOVIES = Number(arg('movies', 600));
const KEY = process.env.TMDB_API_KEY;
if (!KEY) throw new Error('Set TMDB_API_KEY.');
if (process.argv.includes('--refresh')) await rm(cacheDir, {recursive: true, force: true});
const AGENT = 'ToonLoop-pool-builder/1.0 (non-commercial quiz)';
const COUNTRIES = 'US|CA|GB|FR|AU|IE|NZ|DE|ES|IT|BE|NL|DK|SE|NO|FI|PL|BR|MX|AR';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tmdbImage = (file, size) => (file ? `https://image.tmdb.org/t/p/${size}${file}` : null);

async function cached(name, load) {
  const file = path.join(cacheDir, name);
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {}
  const value = await load();
  await mkdir(cacheDir, {recursive: true});
  await writeFile(file, JSON.stringify(value));
  return value;
}
async function fetchJSON(url, tries = 5) {
  for (let attempt = 1; ; attempt++) {
    let response;
    try {
      response = await fetch(url, {headers: {'User-Agent': AGENT, Accept: 'application/json'}});
    } catch (error) {
      if (attempt >= tries) throw error;
      await sleep(1500 * attempt);
      continue;
    }
    if (response.ok) return response.json();
    if (response.status === 404) return null;
    if (attempt >= tries || ![429, 500, 502, 503, 504].includes(response.status))
      throw new Error(`${response.status} for ${url.split('?')[0]}`);
    await sleep((Number(response.headers.get('retry-after')) || 2) * 1000 * attempt);
  }
}
const tmdb = (endpoint, params = '') => fetchJSON(`https://api.themoviedb.org/3/${endpoint}?api_key=${KEY}${params}`);
async function pool(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({length: limit}, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}

// ---------- Selection ----------
async function discover(kind, count) {
  const out = [];
  for (let page = 1; out.length < count && page <= 500; page++) {
    const data = await tmdb(
      `discover/${kind}`,
      `&with_genres=16&sort_by=vote_count.desc&include_adult=false&with_origin_country=${encodeURIComponent(COUNTRIES)}&page=${page}`,
    );
    out.push(...data.results.filter((r) => r.original_language !== 'ja'));
    if (page >= data.total_pages) break;
  }
  return out.slice(0, count).map((r) => ({kind, id: r.id}));
}
const picks = await cached('selection.json', async () => [...(await discover('tv', TV)), ...(await discover('movie', MOVIES))]);
console.log(`selection: ${picks.length}`);

// ---------- Details ----------
const details = await cached('details.json', async () => {
  let done = 0;
  return pool(picks, 8, async ({kind, id}) => {
    const extra = kind === 'tv' ? 'aggregate_credits' : 'credits';
    const d = await tmdb(
      `${kind}/${id}`,
      `&append_to_response=images,keywords,${extra},external_ids,alternative_titles&include_image_language=en,null`,
    );
    if (d && kind === 'tv' && (d.images?.backdrops || []).filter((b) => !b.iso_639_1).length < 6) {
      const stills = [];
      for (const season of (d.seasons || []).filter((s) => s.season_number > 0).slice(0, 2)) {
        const s = await tmdb(`tv/${id}/season/${season.season_number}`);
        stills.push(...(s?.episodes || []).map((e) => e.still_path).filter(Boolean));
      }
      d.stills = stills;
    }
    if (++done % 100 === 0) console.log(`details: ${done}/${picks.length}`);
    return d && {...d, kind};
  });
});

// ---------- Fandom wikis via Wikidata ----------
const wikis = await cached('wikis.json', async () => {
  const ids = [...new Set(details.filter(Boolean).map((d) => d.external_ids?.wikidata_id).filter(Boolean))];
  const out = {};
  for (let i = 0; i < ids.length; i += 50) {
    const data = await fetchJSON(
      `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids.slice(i, i + 50).join('|')}&props=claims&format=json`,
    );
    for (const [id, entity] of Object.entries(data.entities || {})) {
      const wiki = (entity.claims?.P4073 || [])
        .map((c) => c.mainsnak?.datavalue?.value)
        .find((v) => typeof v === 'string' && !v.includes('.'));
      if (wiki) out[id] = wiki;
    }
  }
  return out;
});
console.log(`fandom wikis: ${Object.keys(wikis).length}`);

const GENERIC = /^(additional|various|narrator|himself|herself|themselves|self|voice|uncredited|ensemble|announcer|singer|crowd|kid|boy|girl|man|woman)\b/i;
const castNames = (d) => {
  const cast =
    d.kind === 'tv'
      ? (d.aggregate_credits?.cast || [])
          .sort((a, b) => b.total_episode_count - a.total_episode_count)
          .flatMap((c) => (c.roles || []).sort((a, b) => b.episode_count - a.episode_count).slice(0, 1).map((r) => r.character))
      : (d.credits?.cast || []).sort((a, b) => a.order - b.order).map((c) => c.character);
  return [
    ...new Set(
      cast
        .map((name) =>
          String(name || '')
            .replace(/\((voice|uncredited|singing voice)[^)]*\)/gi, '')
            .split(/\s+\/\s+|;/)[0]
            .replace(/\s+/g, ' ')
            .trim(),
        )
        .filter((name) => name.length > 1 && !GENERIC.test(name) && !/#\d|\d{2,}/.test(name)),
    ),
  ].slice(0, 10);
};
const portraits = await cached('portraits.json', async () => {
  const out = {};
  let done = 0;
  await pool(details.filter(Boolean), 4, async (d) => {
    const wiki = wikis[d.external_ids?.wikidata_id];
    const names = castNames(d);
    if (!wiki || !names.length) return;
    const data = await fetchJSON(
      `https://${wiki}.fandom.com/api.php?action=query&titles=${encodeURIComponent(names.join('|'))}&prop=pageimages&piprop=thumbnail&pithumbsize=400&redirects=1&format=json`,
    ).catch(() => null);
    const pages = Object.values(data?.query?.pages || {});
    const redirects = new Map([...(data?.query?.normalized || []), ...(data?.query?.redirects || [])].map((r) => [r.from, r.to]));
    const resolve = (name) => {
      let title = name;
      for (let i = 0; i < 3 && redirects.has(title); i++) title = redirects.get(title);
      return title;
    };
    out[d.kind + d.id] = names
      .map((name) => ({name, page: pages.find((p) => p.title === resolve(name))}))
      .filter((x) => x.page?.thumbnail?.source)
      .map((x) => ({name: x.name, title: x.page.title, image: x.page.thumbnail.source, wiki}));
    if (++done % 100 === 0) console.log(`portraits: ${done}`);
  });
  return out;
});

// ---------- Assemble ----------
const tercile = (rank, total) => (rank < total / 3 ? 'Easy' : rank < (2 * total) / 3 ? 'Medium' : 'Hard');
const clean = (text) => String(text || '').replace(/\s+/g, ' ').trim();
const textless = (list) => (list || []).filter((i) => !i.iso_639_1).sort((a, b) => b.vote_average - a.vote_average);
const seenTitles = new Set();
// Portraits that show no character (food, places, title cards…), found by checking every picture by eye.
const rejects = new Set(JSON.parse(await readFile(path.join(root, 'scripts/character-rejects.json'), 'utf8')));
const seenImages = new Set(rejects);
const entries = details
  .filter(Boolean)
  .map((d) => {
    const title = d.kind === 'tv' ? d.name : d.title;
    const key = title?.toLocaleLowerCase('en');
    if (!title || seenTitles.has(key) || !d.poster_path || !d.overview) return null;
    const scenes = [
      ...textless(d.images?.backdrops).map((b) => b.file_path),
      ...(d.stills || []).filter((_, i) => i % 3 === 0),
    ];
    if (new Set(scenes).size < 3) return null;
    seenTitles.add(key);
    return {d, title, scenes: [...new Set(scenes)]};
  })
  .filter(Boolean)
  .sort((a, b) => b.d.vote_count - a.d.vote_count);

// Series: films of one TMDB collection (Mulan + Mulan II, Toy Story 1–4) and series or films that share a small
// Fandom wiki (a show and its film). Umbrella wikis (Disney, Pixar…) cover too much and are ignored.
const parent = new Map();
const find = (x) => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
const union = (a, b) => parent.set(find(a), find(b));
const keyOf = (d) => d.kind + d.id;
for (const {d} of entries) parent.set(keyOf(d), keyOf(d));
const link = (groups) => {
  for (const members of groups.values()) for (const m of members.slice(1)) union(members[0], m);
};
const byCollection = new Map(),
  byWiki = new Map();
for (const {d} of entries) {
  const collection = d.belongs_to_collection?.id;
  if (collection) byCollection.set(collection, [...(byCollection.get(collection) || []), keyOf(d)]);
  const wiki = wikis[d.external_ids?.wikidata_id];
  if (wiki) byWiki.set(wiki, [...(byWiki.get(wiki) || []), keyOf(d)]);
}
link(byCollection);
link(new Map([...byWiki].filter(([, members]) => members.length <= 4)));
const titleByKey = new Map(entries.map(({d, title}) => [keyOf(d), title]));
const seriesOf = new Map();
for (const {d} of entries) seriesOf.set(find(keyOf(d)), [...(seriesOf.get(find(keyOf(d))) || []), keyOf(d)]);
// A character counts for every cartoon whose cast lists the same wiki page, and only for those.
const appearances = new Map();
for (const {d} of entries)
  for (const c of portraits[keyOf(d)] || []) {
    const id = c.wiki + ':' + c.title;
    appearances.set(id, [...new Set([...(appearances.get(id) || []), titleByKey.get(keyOf(d))])]);
  }

const anime = entries.map(({d, title, scenes}, i) => {
  const level = tercile(i, entries.length);
  const year = Number(String(d.first_air_date || d.release_date || '').slice(0, 4)) || null;
  const alt = (d.alternative_titles?.results || d.alternative_titles?.titles || [])
    .filter((t) => ['US', 'GB', 'CA', 'AU'].includes(t.iso_3166_1))
    .map((t) => t.title);
  const keywords = (d.keywords?.results || d.keywords?.keywords || []).map((k) => k.name.replace(/^\w/, (c) => c.toUpperCase()));
  const cast = (portraits[d.kind + d.id] || [])
    .filter((c) => !seenImages.has(c.image) && seenImages.add(c.image))
    .slice(0, 6)
    .map((c) => ({
      id: 'tc' + createHash('sha1').update(c.wiki + ':' + c.title).digest('hex').slice(0, 12),
      name: c.name,
      aliases: [...new Set([c.name, c.title])],
      image: c.image,
      difficulty: null,
      works: appearances.get(c.wiki + ':' + c.title) || [title],
    }));
  const posters = textless(d.images?.posters)
    .map((p) => p.file_path)
    .filter((p) => p !== d.poster_path)
    .slice(0, 3)
    .map((p) => tmdbImage(p, 'w780'));
  const logo = (d.images?.logos || []).filter((l) => l.iso_639_1 === 'en').sort((a, b) => b.vote_average - a.vote_average)[0];
  const entry = {
    id: (d.kind === 'tv' ? 'tv-' : 'mv-') + d.id,
    tmdbId: d.id,
    title,
    aliases: [...new Set([title, d.original_name || d.original_title, ...alt].filter(Boolean))],
    year,
    studio: d.production_companies?.[0]?.name || '',
    source: d.kind === 'tv' ? d.networks?.[0]?.name || '' : 'Cinema',
    score: Number.isFinite(d.vote_average) ? Math.round(d.vote_average * 10) / 10 : null,
    scoreSource: 'TMDB',
    genres: (d.genres || []).map((g) => g.name).filter((g) => g !== 'Animation').slice(0, 4),
    tags: keywords.slice(0, 6),
    secondary: [d.kind === 'tv' ? 'Series' : 'Film', ...keywords.slice(6, 14)],
    cover: tmdbImage(d.poster_path, 'w342'),
    screenshots: scenes.slice(0, 9).map((s) => tmdbImage(s, 'w1280')),
    difficulty: {screenshot: level, anidle: level},
    synopsis: clean(d.overview),
    characters: cast,
    popularCharacter: cast[0]?.name, // scripts/fill_popular.mjs names the lead role, never the masked title
    clueSource: `https://www.themoviedb.org/${d.kind}/${d.id}`,
  };
  const members = seriesOf.get(find(keyOf(d))) || [];
  if (members.length > 1) {
    entry.series = 'ts-' + find(keyOf(d));
    entry.seriesTitles = members.filter((m) => m !== keyOf(d)).map((m) => titleByKey.get(m));
  }
  if (posters.length) entry.opening = {images: posters, difficulty: level};
  if (logo) entry.ending = {image: tmdbImage(logo.file_path, 'w500'), difficulty: level};
  if (cast[0]) {
    entry.character = cast[0].name;
    entry.characterAliases = cast[0].aliases;
    entry.characterImage = cast[0].image;
  }
  return entry;
});
// Character difficulty follows the rank of their cartoon across all characters, so every level has enough faces.
const allCharacters = anime.flatMap((a) => a.characters);
allCharacters.forEach((c, i) => (c.difficulty = tercile(i, allCharacters.length)));

await writeFile(
  path.join(root, 'data/pool.json'),
  JSON.stringify({
    version: 1,
    key: 'tmdb-toon-pool-v1',
    name: 'ToonLoop pool',
    demo: false,
    builtAt: new Date().toISOString().slice(0, 10),
    sources: ['https://www.themoviedb.org/', 'https://www.wikidata.org/', 'https://www.fandom.com/'],
    description: 'Built from TMDB, Wikidata and Fandom. Images load from their servers while you play.',
    anime,
  }),
);
const count = (fn) => anime.filter(fn).length;
console.log(
  `pool.json: ${anime.length} cartoons · ${new Set(anime.map((a) => a.series).filter(Boolean)).size} series (${count((a) => a.id.startsWith('tv-'))} series) · ${allCharacters.length} characters from ${count((a) => a.characters.length)} cartoons · ${count((a) => a.opening)} with posters · ${count((a) => a.ending)} with logos · ${count((a) => a.studio && a.source && a.genres.length)} Toondle-ready`,
);
