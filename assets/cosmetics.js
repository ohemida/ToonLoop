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
    price: 500,
    description: 'Knows a show from one frame.',
  },
  {id: 'title-oracle', type: 'title', name: 'Poster Pro', price: 600, description: 'Spots a show without its title.'},
  {
    id: 'title-otaku',
    type: 'title',
    name: 'Certified Toonie',
    price: 1500,
    description: 'The rewatch list speaks for itself.',
  },
  {
    id: 'title-sensei',
    type: 'title',
    name: 'Animation Buff',
    price: 3000,
    description: 'Teaches the rest of the party.',
  },
  {
    id: 'title-legend',
    type: 'title',
    name: 'Loop Legend',
    price: 8000,
    description: 'Reserved for the truly dedicated.',
  },
  {id: 'name-sakura', type: 'name', name: 'Bubblegum pink', price: 600, description: 'Sweet, bright and stretchy.'},
  {id: 'name-ice', type: 'name', name: 'Cool blue', price: 800, description: 'Cool, crisp and calm.'},
  {id: 'name-gold', type: 'name', name: 'Golden ticket', price: 1500, description: 'A warm metallic gradient.'},
  {id: 'name-sunset', type: 'name', name: 'Cartoon sunset', price: 3000, description: 'Orange fading into violet.'},
  {
    id: 'name-aurora',
    type: 'name',
    name: 'Rainbow shimmer',
    price: 6000,
    description: 'An animated rainbow gradient.',
  },
  {
    id: 'banner-dusk',
    type: 'banner',
    name: 'Evening credits',
    price: 800,
    description: 'The original ToonLoop evening sky.',
  },
  {id: 'banner-sakura', type: 'banner', name: 'Polka dots', price: 1500, description: 'Big dots on a warm backdrop.'},
  {
    id: 'banner-manga',
    type: 'banner',
    name: 'Comic burst',
    price: 1800,
    description: 'Sunburst rays and halftone dots.',
  },
  {id: 'banner-city', type: 'banner', name: 'Toon town', price: 3500, description: 'A cartoon skyline after dark.'},
  {id: 'banner-stars', type: 'banner', name: 'Space toon', price: 5000, description: 'Deep space with drifting stars.'},
  {id: 'effect-sparkle', type: 'effect', name: 'Twinkle', price: 1000, description: 'A quick burst of sparkles.'},
  {
    id: 'effect-sakura',
    type: 'effect',
    name: 'Comic pow',
    price: 2000,
    description: 'POW! BAM! ZAP! for every good guess.',
  },
  {id: 'effect-confetti', type: 'effect', name: 'Confetti', price: 3000, description: 'Colourful confetti rains down.'},
  {
    id: 'effect-fireworks',
    type: 'effect',
    name: 'Grand finale',
    price: 6000,
    description: 'Fireworks before the credits roll.',
  },
  {id: 'tl-title-ready', type: 'title', name: 'I’m Ready!', price: 500, description: 'Every single morning.'},
  {id: 'tl-title-math', type: 'title', name: 'Mathematical!', price: 1000, description: 'Algebraic, even.'},
  {
    id: 'tl-title-shorts',
    type: 'title',
    name: 'Eat My Shorts',
    price: 1600,
    description: 'Said with a slingshot in hand.',
  },
  {
    id: 'tl-title-bear',
    type: 'title',
    name: 'Smarter Than the Average',
    price: 2500,
    description: 'Picnic baskets beware.',
  },
  {id: 'tl-name-slime', type: 'name', name: 'Slime green', price: 800, description: 'Fresh from the bucket.'},
  {
    id: 'tl-name-frosting',
    type: 'name',
    name: 'Frosting pink',
    price: 1500,
    description: 'Sweet pink with a sugary shine.',
  },
  {
    id: 'tl-banner-sky',
    type: 'banner',
    name: 'Opening sky',
    price: 2500,
    description: 'Blue sky and fluffy clouds before the couch.',
  },
  {
    id: 'tl-banner-lagoon',
    type: 'banner',
    name: 'Flower-sky lagoon',
    price: 3000,
    description: 'Flower clouds over a bright lagoon.',
  },
  {
    id: 'tl-banner-portal',
    type: 'banner',
    name: 'Portal green',
    price: 3500,
    description: 'A green portal opening in the dark.',
  },
  {
    id: 'tl-effect-bubbles',
    type: 'effect',
    name: 'Bubble blower',
    price: 2500,
    description: 'Bubbles float across the screen.',
  },
  {
    id: 'tl-effect-donuts',
    type: 'effect',
    name: 'Donut drop',
    price: 3000,
    description: 'Pink donuts rain from the sky.',
  },
  {
    id: 'tl-effect-portal',
    type: 'effect',
    name: 'Portal zap',
    price: 4500,
    description: 'A green burst from another dimension.',
  },
  {
    id: 'tl-title-cowabunga',
    type: 'title',
    name: 'Cowabunga!',
    price: 700,
    description: 'Said while landing a perfect round.',
  },
  {id: 'tl-title-zoinks', type: 'title', name: 'Zoinks!', price: 1200, description: 'Unmasks every mystery cartoon.'},
  {
    id: 'tl-title-binge',
    type: 'title',
    name: 'Saturday Binger',
    price: 2000,
    description: 'Up before the first cartoon starts.',
  },
  {
    id: 'tl-title-folks',
    type: 'title',
    name: 'That’s All, Folks',
    price: 3000,
    description: 'The last word in every round.',
  },
  {
    id: 'tl-name-cel',
    type: 'name',
    name: 'Cel orange',
    price: 900,
    description: 'Bright orange with a crisp ink line.',
  },
  {id: 'tl-name-toxic', type: 'name', name: 'Toxic glow', price: 2000, description: 'Radioactive green that hums.'},
  {
    id: 'tl-banner-cereal',
    type: 'banner',
    name: 'Cereal morning',
    price: 2500,
    description: 'A full bowl in front of the TV.',
  },
  {
    id: 'tl-banner-studio',
    type: 'banner',
    name: 'Animation desk',
    price: 2800,
    description: 'A sketch on the light table.',
  },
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
  'tl-effect-bubbles': {
    motion: 'rise',
    count: 24,
    glyphs: ['img:assets/cosmetics/p-bubble.svg'],
    colors: ['#bdeeff', '#7fdcff', '#ffffff'],
  },
  'tl-effect-donuts': {
    motion: 'roll',
    count: 24,
    glyphs: ['img:assets/cosmetics/p-donut.svg'],
    colors: ['#ff79b8', '#ffc2dd', '#d9a05b'],
  },
  'tl-effect-portal': {motion: 'portal', count: 32, glyphs: ['✺', '✹', '✦'], colors: ['#7dff3b', '#e8ff9a', '#2fd04a']},
  'effect-sparkle': {motion: 'dizzy', count: 22, glyphs: ['✦', '✧', '⋆'], colors: ['#fff6c9', '#ffe08a', '#ffffff']},
  'effect-sakura': {
    motion: 'pop',
    count: 14,
    glyphs: ['POW!', 'BAM!', 'ZAP!', 'BOING!'],
    colors: ['#ffe14d', '#ff5a3c', '#4fd1ff', '#ff7ad1'],
  },
  'effect-confetti': {
    motion: 'toonfall',
    count: 40,
    glyphs: ['▮', '▬', '●'],
    colors: ['#ff6b8b', '#ffd166', '#6be3ff', '#9b8cff', '#7dffb0'],
  },
  'effect-fireworks': {
    motion: 'iris',
    count: 36,
    glyphs: ['✺', '✹', '·'],
    colors: ['#ffb347', '#ff6bd6', '#6bc8ff', '#fff27a'],
  },
};

const random = (min, max) => min + Math.random() * (max - min);
const vw = (n) => `${n.toFixed(1)}vw`,
  vh = (n) => `${n.toFixed(1)}vh`,
  vmin = (n) => `${n.toFixed(1)}vmin`,
  ms = (n) => `${Math.round(n)}ms`;
/** Points on a circle around the screen centre, used by the radial motions. */
function radial(set, distance) {
  const angle = random(0, Math.PI * 2);
  set('--tx', vmin(Math.cos(angle) * distance));
  set('--ty', vmin(Math.sin(angle) * distance));
}
/** Start point, path and timing of one particle; styles.css (.celebration) turns these into the motion. */
function placeParticle(p, motion, index, count, bursts) {
  const set = (name, value) => p.style.setProperty(name, value);
  set('--spin', `${Math.round(random(-360, 360))}deg`);
  set('--size', `${random(0.8, 1.9).toFixed(2)}rem`);
  set('--delay', ms(random(0, 400)));
  set('--ox', vw(random(0, 100)));
  set('--oy', '50vh');
  set('--dx', vw(random(-15, 15)));
  switch (motion) {
    case 'twinkle':
      set('--ox', vw(random(6, 94)));
      set('--oy', vh(random(8, 85)));
      set('--size', `${random(0.9, 2.3).toFixed(2)}rem`);
      set('--delay', ms(random(0, 1200)));
      break;
    case 'gust':
      set('--oy', vh(random(5, 85)));
      set('--dy', vh(random(-20, 25)));
      set('--delay', ms(random(0, 900)));
      break;
    case 'rockets': {
      const burst = bursts[index % bursts.length];
      set('--ox', vw(burst.x));
      set('--oy', vh(burst.y));
      radial(set, random(9, 22));
      set('--delay', ms(burst.delay + 700 + random(0, 80)));
      break;
    }
    case 'ki':
      // The first half is drawn in while the blast charges, the rest flies out when it fires.
      set('--ox', '50vw');
      set('--oy', '45vh');
      p.dataset.phase = index < count / 2 ? 'in' : 'out';
      radial(set, index < count / 2 ? random(22, 42) : random(30, 75));
      set('--delay', ms(index < count / 2 ? random(0, 350) : 650 + random(0, 120)));
      break;
    case 'whirl':
      set('--ox', '50vw');
      set('--oy', '45vh');
      set('--a', `${Math.round(random(0, 360))}deg`);
      set('--r', vmin(random(32, 62)));
      set('--delay', ms(450 + random(0, 500)));
      break;
    case 'portal':
      set('--ox', '50vw');
      set('--oy', '45vh');
      radial(set, random(30, 58));
      set('--delay', ms(250 + random(0, 1000)));
      break;
    case 'bounce':
      set('--ox', vw(random(6, 92)));
      set('--dx', vw(random(-8, 8)));
      set('--delay', ms(index * 110));
      break;
    case 'cannon':
    case 'fountain': {
      // Confetti shoots up from both bottom corners, a fountain from the middle, then everything falls.
      const left = index % 2 === 0;
      set('--ox', motion === 'fountain' ? vw(random(46, 54)) : left ? '-2vw' : '102vw');
      set('--oy', '104vh');
      set('--tx', motion === 'fountain' ? vw(random(-32, 32)) : vw((left ? 1 : -1) * random(18, 55)));
      set('--ty', vh(-random(55, 90)));
      set('--delay', ms(random(0, 300)));
      break;
    }
    case 'scatter':
      set('--ox', '50vw');
      set('--oy', '50vh');
      set('--tx', vw((index % 2 ? 1 : -1) * random(8, 45)));
      set('--ty', vh(-random(10, 35)));
      set('--delay', ms(random(0, 120)));
      break;
    case 'rise':
      set('--dx', vw(random(4, 10)));
      set('--delay', ms(random(0, 700)));
      break;
    case 'drop':
      // Blocks fall in columns, like pieces in a well.
      set('--ox', vw(Math.round(random(0, 19)) * 5));
      set('--spin', '0deg');
      set('--dx', '0vw');
      set('--delay', ms(random(0, 900)));
      break;
    case 'powerup':
      // Eight pixel sparks per ring, shot straight out in the eight directions.
      set('--ox', '50vw');
      set('--oy', '45vh');
      {
        const angle = ((index % 8) / 8) * Math.PI * 2,
          distance = 14 + Math.floor(index / 8) * 9;
        set('--tx', vmin(Math.cos(angle) * distance));
        set('--ty', vmin(Math.sin(angle) * distance));
      }
      set('--delay', ms(250 + Math.floor(index / 8) * 120));
      break;
    case 'coinpop':
      set('--ox', vw(random(8, 92)));
      set('--ty', vh(-random(28, 48)));
      set('--delay', ms(index * 90));
      break;
    case 'pixelrain':
      set('--ox', vw(Math.round(random(0, 24)) * 4));
      set('--delay', ms(random(0, 900)));
      break;
    case 'levelclear':
    case 'iris':
      set('--ox', '50vw');
      set('--oy', '45vh');
      radial(set, random(16, 40));
      set('--delay', ms((motion === 'iris' ? 200 : 300) + (index % 3) * 220 + random(0, 80)));
      break;
    case 'oneup':
      set('--ox', vw(random(20, 80)));
      set('--oy', vh(random(30, 70)));
      set('--delay', ms(250 + index * 140));
      break;
    case 'lineclear': {
      // Blocks land in the bottom two rows, left to right, then the rows flash and clear.
      const column = index % 20,
        row = Math.floor(index / 20) % 2;
      set('--ox', vw(column * 5));
      set('--land', `calc(100vh - ${(row + 1) * 5}vw)`);
      set('--delay', ms(index * 22));
      break;
    }
    case 'dizzy':
      set('--ox', '50vw');
      set('--oy', '38vh');
      set('--phase', `${((index / count) * -1.8).toFixed(2)}s`);
      set('--delay', ms(0));
      break;
    case 'toonfall':
      set('--ox', vw(random(3, 97)));
      set('--delay', ms(random(0, 700)));
      break;
    case 'pop':
      set('--ox', vw(random(12, 80)));
      set('--oy', vh(random(15, 70)));
      set('--spin', `${Math.round(random(-14, 14))}deg`);
      set('--size', `${random(1.4, 2.4).toFixed(2)}rem`);
      set('--delay', ms(index * 110));
      break;
    case 'roll': {
      const right = index % 2 === 0;
      set('--ox', right ? '-10vw' : '106vw');
      set('--oy', vh(random(62, 90)));
      set('--tx', vw((right ? 1 : -1) * 124));
      set('--spin', `${right ? 720 : -720}deg`);
      set('--size', `${random(1.5, 2.4).toFixed(2)}rem`);
      set('--delay', ms(index * 120));
      break;
    }
  }
}
/** Extra layers some effects draw besides their particles (a charging orb, rings, a logo, rockets). */
function effectExtras(layer, motion, spec, bursts) {
  const add = (cls, styles = {}) => {
    const el = document.createElement(cls === 'whirl-logo' ? 'img' : 'i');
    el.className = cls;
    for (const [key, value] of Object.entries(styles)) el.style.setProperty(key, value);
    layer.append(el);
    return el;
  };
  if (motion === 'ki') {
    add('ki-core', {color: spec.colors[1] || spec.colors[0]});
    add('ki-flash');
    for (const delay of [650, 800, 950]) add('celebration-ring', {color: spec.colors[0], '--ring-delay': ms(delay)});
  }
  if (motion === 'whirl' && spec.logo) {
    const logo = add('whirl-logo');
    logo.src = spec.logo;
    logo.alt = '';
  }
  if (motion === 'portal') add('portal-ring', {color: spec.colors[0]});
  if (motion === 'powerup') add('powerup-star', {color: spec.colors[1] || spec.colors[0]});
  if (motion === 'levelclear' || motion === 'oneup') {
    const label = add('effect-label', {color: spec.colors[0]});
    label.textContent = motion === 'oneup' ? '1UP' : spec.text || 'CLEAR!';
  }
  if (motion === 'iris') add('iris');
  if (motion === 'lineclear') add('line-flash');
  if (motion === 'rockets')
    for (const burst of bursts)
      add('rocket', {'--ox': vw(burst.x), '--oy': vh(burst.y), '--delay': ms(burst.delay), color: spec.colors[0]});
}
/** Plays a celebration effect once. Does nothing for reduced-motion users. */
export function celebrate(effect) {
  const spec = PARTICLES[effect];
  if (!spec || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('.celebration')?.remove();
  const motion = spec.motion || 'fall';
  const layer = document.createElement('div');
  layer.className = `celebration ${effect} motion-${motion}`;
  layer.setAttribute('aria-hidden', 'true');
  const bursts =
    motion === 'rockets'
      ? [0, 1, 2].map((k) => ({x: random(18, 82), y: random(14, 40), delay: k * 450}))
      : [{x: 50, y: 45, delay: 0}];
  effectExtras(layer, motion, spec, bursts);
  for (let i = 0; i < spec.count; i++) {
    const p = document.createElement('span');
    const glyph = spec.glyphs[i % spec.glyphs.length];
    if (glyph.startsWith('img:')) {
      const img = document.createElement('img');
      img.src = glyph.slice(4);
      img.alt = '';
      p.append(img);
    } else p.textContent = glyph;
    placeParticle(p, motion, i, spec.count, bursts);
    p.style.color = spec.colors[i % spec.colors.length];
    layer.append(p);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3800);
}
