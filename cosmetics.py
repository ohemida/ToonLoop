"""Local cosmetic catalogue. Prices and item types mirror the cloud catalogue."""

ITEMS = (
    ('silver', 'Silver screen', 250, 'frame'),
    ('orbit', 'Rubber hose', 650, 'frame'),
    ('starlit', 'Seeing stars', 1600, 'frame'),
    ('fern', 'Treehouse', 400, 'frame'),
    ('ink', 'Ink outline', 900, 'frame'),
    ('lunar', 'Night shift', 2200, 'frame'),
    ('sakura', 'Bubble pop', 1200, 'frame'),
    ('neon', 'Neon toon', 3000, 'frame'),
    ('ember', 'Villain crown', 4000, 'frame'),
    ('aurora', 'Rainbow wash', 5500, 'frame'),
    ('holo', 'Collector’s cel', 7500, 'frame'),
    ('galaxy', 'Space toon', 10000, 'frame'),
    ('title-rookie', 'Saturday Morning', 0, 'title'),
    ('title-sleuth', 'Scene Stealer', 350, 'title'),
    ('title-oracle', 'Poster Pro', 500, 'title'),
    ('title-otaku', 'Certified Toonie', 1200, 'title'),
    ('title-sensei', 'Animation Buff', 2800, 'title'),
    ('title-legend', 'Loop Legend', 6500, 'title'),
    ('name-sakura', 'Bubblegum pink', 300, 'name'),
    ('name-ice', 'Cool blue', 500, 'name'),
    ('name-gold', 'Golden ticket', 1200, 'name'),
    ('name-sunset', 'Cartoon sunset', 2500, 'name'),
    ('name-aurora', 'Rainbow shimmer', 6000, 'name'),
    ('banner-dusk', 'Evening credits', 350, 'banner'),
    ('banner-sakura', 'Polka dots', 900, 'banner'),
    ('banner-manga', 'Comic burst', 1600, 'banner'),
    ('banner-city', 'Toon town', 2800, 'banner'),
    ('banner-stars', 'Space toon', 5000, 'banner'),
    ('effect-sparkle', 'Twinkle', 500, 'effect'),
    ('effect-sakura', 'Comic pow', 1200, 'effect'),
    ('effect-confetti', 'Confetti', 2500, 'effect'),
    ('effect-fireworks', 'Grand finale', 5500, 'effect'),
)
COSMETICS = {item: {'id': item, 'name': name, 'price': price, 'type': kind} for item, name, price, kind in ITEMS}
DEFAULT_SLOTS = {'title': 'title-rookie', 'name': None, 'banner': None, 'effect': None}
DEFAULT_LOOK = {'frame': 'classic', 'title': 'title-rookie', 'nameStyle': None, 'banner': None}
