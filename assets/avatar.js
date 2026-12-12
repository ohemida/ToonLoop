export const FRAMES = [
  {id: 'classic', name: 'Classic', description: 'The original ToonLoop profile.', price: 0},
  {id: 'silver', name: 'Silver screen', description: 'A polished outline, ready for the premiere.', price: 600},
  {id: 'orbit', name: 'Rubber hose', description: 'Two bouncy rings, one endless loop.', price: 1200},
  {id: 'starlit', name: 'Seeing stars', description: 'Stars circling your head after a bonk.', price: 2500},
  {id: 'fern', name: 'Treehouse', description: 'Leafy corners from the backyard.', price: 800},
  {id: 'ink', name: 'Ink outline', description: 'A bold black outline, straight from the cel.', price: 1200},
  {id: 'lunar', name: 'Night shift', description: 'A crescent for late-night cartoons.', price: 3000},
  {id: 'sakura', name: 'Bubble pop', description: 'Bubbles floating around your picture.', price: 2000},
  {id: 'neon', name: 'Neon toon', description: 'A glow that shifts from pink to cyan.', price: 4000},
  {id: 'ember', name: 'Villain crown', description: 'A smouldering ring fit for a cartoon villain.', price: 5000},
  {id: 'aurora', name: 'Rainbow wash', description: 'Colours that wash across like a title card.', price: 6500},
  {id: 'holo', name: 'Collector’s cel', description: 'The shine of a rare production cel.', price: 8000},
  {id: 'galaxy', name: 'Space toon', description: 'A deep-space ring with orbiting stars.', price: 12000},
  {id: 'tl-donut', name: 'Pink-glazed donut', description: 'Pink frosting with sprinkles. Mmm.', price: 2500},
  {id: 'tl-portal', name: 'Portal swirl', description: 'A green portal swirling around your picture.', price: 3500},
  {id: 'tl-sponge', name: 'Sea sponge', description: 'Yellow, square-ish and full of holes.', price: 2500},
  {id: 'tl-rings', name: 'Closing rings', description: 'Red rings that close the show.', price: 4500},
  {id: 'tl-slime', name: 'Slime drip', description: 'Green slime, dripping straight down.', price: 3000},
  {id: 'tl-triangle', name: 'Mystery triangle', description: 'A one-eyed triangle keeps watch.', price: 6000},
];

const frames = new Set(FRAMES.map(({id}) => id));
const profilePicture = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const privatePicture = /^\/api\/account\/picture\?v=\d+$/;

export function avatarMarkup(name, url, esc, frame, {variant = 'player-avatar', initials, alt} = {}) {
  const ring = frames.has(frame) ? frame : 'classic';
  const fallback =
    initials ??
    Array.from(name || '?')
      .slice(0, variant === 'player-avatar' ? 1 : 2)
      .join('')
      .toUpperCase();
  const owned = variant.includes('appearance-avatar') || variant === 'avatar';
  const picture = profilePicture.test(url) || (owned && privatePicture.test(url));
  const content = picture
    ? `<img class="avatar-image${owned ? ' own-profile-picture' : ''}" src="${url}" alt="${esc(alt || '')}" decoding="async">`
    : esc(fallback);
  return `<span class="toonloop-avatar ${variant} frame-${ring}"${alt && picture ? '' : ' aria-hidden="true"'}>${content}</span>`;
}
