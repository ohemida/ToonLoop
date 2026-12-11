// Client catalogue for cosmetics besides frames. Ids and prices must match
// cloud/engine.js (checked by tests/cosmetics.test.js); the server is authoritative.
export const COSMETIC_TYPES = [
  {
    type: 'title',
    tab: 'titles',
    label: 'Titles',
    heading: 'Say who you are.',
    text: 'A short title under your name, shown to friends and on the leaderboard.',
  },
  {
    type: 'name',
    tab: 'names',
    label: 'Name colours',
    heading: 'Make your name stand out.',
    text: 'Colours and shimmers for your username wherever other players see it.',
  },
  {
    type: 'banner',
    tab: 'banners',
    label: 'Banners',
    heading: 'Your card, your scene.',
    text: 'A backdrop behind your card in the friends list and on the leaderboard podium.',
  },
  {
    type: 'effect',
    tab: 'effects',
    label: 'Effects',
    heading: 'Celebrate every good guess.',
    text: 'A short animation that plays on your screen when you answer correctly.',
  },
];

export const COSMETIC_ITEMS = [
  {id: 'title-rookie', type: 'title', name: 'Saturday Morning', price: 0, description: 'Cereal, pyjamas and cartoons.'},
  {
    id: 'title-sleuth',
    type: 'title',
    name: 'Scene Stealer',
    price: 350,
    description: 'Knows a show from one frame.',
  },
  {id: 'title-oracle', type: 'title', name: 'Poster Pro', price: 500, description: 'Spots a show without its title.'},
  {
    id: 'title-otaku',
    type: 'title',
    name: 'Certified Toonie',
    price: 1200,
    description: 'The rewatch list speaks for itself.',
  },
  {id: 'title-sensei', type: 'title', name: 'Animation Buff', price: 2800, description: 'Teaches the rest of the party.'},
  {
    id: 'title-legend',
    type: 'title',
    name: 'Loop Legend',
    price: 6500,
    description: 'Reserved for the truly dedicated.',
  },
  {id: 'name-sakura', type: 'name', name: 'Bubblegum pink', price: 300, description: 'Sweet, bright and stretchy.'},
  {id: 'name-ice', type: 'name', name: 'Cool blue', price: 500, description: 'Cool, crisp and calm.'},
  {id: 'name-gold', type: 'name', name: 'Golden ticket', price: 1200, description: 'A warm metallic gradient.'},
  {id: 'name-sunset', type: 'name', name: 'Cartoon sunset', price: 2500, description: 'Orange fading into violet.'},
  {
    id: 'name-aurora',
    type: 'name',
    name: 'Rainbow shimmer',
    price: 6000,
    description: 'An animated rainbow gradient.',
  },
  {id: 'banner-dusk', type: 'banner', name: 'Evening credits', price: 350, description: 'The original ToonLoop evening sky.'},
  {id: 'banner-sakura', type: 'banner', name: 'Polka dots', price: 900, description: 'Big dots on a warm backdrop.'},
  {id: 'banner-manga', type: 'banner', name: 'Comic burst', price: 1600, description: 'Sunburst rays and halftone dots.'},
  {id: 'banner-city', type: 'banner', name: 'Toon town', price: 2800, description: 'A cartoon skyline after dark.'},
  {id: 'banner-stars', type: 'banner', name: 'Space toon', price: 5000, description: 'Deep space with drifting stars.'},
  {id: 'effect-sparkle', type: 'effect', name: 'Twinkle', price: 500, description: 'A quick burst of sparkles.'},
  {
    id: 'effect-sakura',
    type: 'effect',
    name: 'Comic pow',
    price: 1200,
    description: 'POW! BAM! ZAP! for every good guess.',
  },
  {id: 'effect-confetti', type: 'effect', name: 'Confetti', price: 2500, description: 'Colourful confetti rains down.'},
  {
    id: 'effect-fireworks',
    type: 'effect',
    name: 'Grand finale',
    price: 5500,
    description: 'Fireworks before the credits roll.',
  },
  {id: 'tl-title-ready', type: 'title', name: 'I’m Ready!', price: 400, description: 'Every single morning.'},
  {id: 'tl-title-math', type: 'title', name: 'Mathematical!', price: 900, description: 'Algebraic, even.'},
  {id: 'tl-title-shorts', type: 'title', name: 'Eat My Shorts', price: 1500, description: 'Said with a slingshot in hand.'},
  {id: 'tl-title-bear', type: 'title', name: 'Smarter Than the Average', price: 2200, description: 'Picnic baskets beware.'},
  {id: 'tl-name-slime', type: 'name', name: 'Slime green', price: 400, description: 'Fresh from the bucket.'},
  {id: 'tl-name-frosting', type: 'name', name: 'Frosting pink', price: 800, description: 'Sweet pink with a sugary shine.'},
  {id: 'tl-banner-sky', type: 'banner', name: 'Opening sky', price: 1800, description: 'Blue sky and fluffy clouds before the couch.'},
  {id: 'tl-banner-lagoon', type: 'banner', name: 'Flower-sky lagoon', price: 2600, description: 'Flower clouds over a bright lagoon.'},
  {id: 'tl-banner-portal', type: 'banner', name: 'Portal green', price: 3400, description: 'A green portal opening in the dark.'},
  {id: 'tl-effect-bubbles', type: 'effect', name: 'Bubble blower', price: 1800, description: 'Bubbles float across the screen.'},
  {id: 'tl-effect-donuts', type: 'effect', name: 'Donut drop', price: 2600, description: 'Pink donuts rain from the sky.'},
  {id: 'tl-effect-portal', type: 'effect', name: 'Portal zap', price: 3800, description: 'A green burst from another dimension.'},
  {id: 'tl-title-cowabunga', type: 'title', name: 'Cowabunga!', price: 600, description: 'Said while landing a perfect round.'},
  {id: 'tl-title-zoinks', type: 'title', name: 'Zoinks!', price: 1100, description: 'Unmasks every mystery cartoon.'},
  {id: 'tl-title-binge', type: 'title', name: 'Saturday Binger', price: 1800, description: 'Up before the first cartoon starts.'},
  {id: 'tl-title-folks', type: 'title', name: 'That’s All, Folks', price: 2600, description: 'The last word in every round.'},
  {id: 'tl-name-cel', type: 'name', name: 'Cel orange', price: 600, description: 'Bright orange with a crisp ink line.'},
  {id: 'tl-name-toxic', type: 'name', name: 'Toxic glow', price: 1400, description: 'Radioactive green that hums.'},
  {id: 'tl-banner-cereal', type: 'banner', name: 'Cereal morning', price: 2000, description: 'A full bowl in front of the TV.'},
  {id: 'tl-banner-studio', type: 'banner', name: 'Animation desk', price: 2400, description: 'A sketch on the light table.'},
];

const byId = new Map(COSMETIC_ITEMS.map((item) => [item.id, item]));
const valid = (id, type) => byId.get(id)?.type === type;
export const cosmeticItem = (id) => byId.get(id) || null;
export const titleText = (id) => (valid(id, 'title') ? byId.get(id).name : '');

/** Username (with name colour) and optional title, HTML-escaped. */
export function nameMarkup(username, look = {}, esc) {
  const style = valid(look?.nameStyle, 'name') ? ` ${look.nameStyle}` : '';
  const title = titleText(look?.title);
  return `<span class="player-name${style}">${esc(username)}</span>${title ? `<small class="player-title">${esc(title)}</small>` : ''}`;
}

/** Class for a card banner, or an empty string. */
export const bannerClass = (look) => (valid(look?.banner, 'banner') ? ` has-banner ${look.banner}` : '');

const PARTICLES = {
  'tl-effect-bubbles': {count: 24, glyphs: ['img:assets/cosmetics/p-bubble.svg'], colors: ['#bdeeff', '#7fdcff', '#ffffff']},
  'tl-effect-donuts': {count: 24, glyphs: ['img:assets/cosmetics/p-donut.svg'], colors: ['#ff79b8', '#ffc2dd', '#d9a05b']},
  'tl-effect-portal': {count: 32, glyphs: ['✺', '✹', '✦'], colors: ['#7dff3b', '#e8ff9a', '#2fd04a']},
  'effect-sparkle': {count: 22, glyphs: ['✦', '✧', '⋆'], colors: ['#fff6c9', '#ffe08a', '#ffffff']},
  'effect-sakura': {count: 14, glyphs: ['POW!', 'BAM!', 'ZAP!', 'BOING!'], colors: ['#ffe14d', '#ff5a3c', '#4fd1ff', '#ff7ad1']},
  'effect-confetti': {
    count: 40,
    glyphs: ['▮', '▬', '●'],
    colors: ['#ff6b8b', '#ffd166', '#6be3ff', '#9b8cff', '#7dffb0'],
  },
  'effect-fireworks': {count: 36, glyphs: ['✺', '✹', '·'], colors: ['#ffb347', '#ff6bd6', '#6bc8ff', '#fff27a']},
};

/** Plays a celebration effect once. Does nothing for reduced-motion users. */
export function celebrate(effect) {
  const spec = PARTICLES[effect];
  if (!spec || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('.celebration')?.remove();
  const layer = document.createElement('div');
  layer.className = `celebration ${effect}`;
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < spec.count; i++) {
    const p = document.createElement('span');
    const glyph = spec.glyphs[i % spec.glyphs.length];
    if (glyph.startsWith('img:')) {
      const img = document.createElement('img');
      img.src = glyph.slice(4);
      img.alt = '';
      p.append(img);
    } else p.textContent = glyph;
    p.style.setProperty('--x', `${Math.round(Math.random() * 100)}vw`);
    p.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 30)}vw`);
    p.style.setProperty('--delay', `${Math.round(Math.random() * 350)}ms`);
    p.style.setProperty('--size', `${(0.8 + Math.random() * 1.1).toFixed(2)}rem`);
    p.style.setProperty('--spin', `${Math.round((Math.random() - 0.5) * 720)}deg`);
    p.style.color = spec.colors[i % spec.colors.length];
    layer.append(p);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 2400);
}
