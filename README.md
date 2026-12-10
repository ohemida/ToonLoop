# ToonLoop

A free, non-commercial cartoon quiz. Guess the cartoon from scenes, characters, textless posters and blurred title
logos, zoom in on a single detail, and find the target in **Toondle** by comparing year, studio, network, rating,
genres and keywords. ToonLoop covers Western animated series and films and is built on the same engine as
[AniLoop](https://github.com/ohemida/AniLoop) and [GameLoop](https://github.com/ohemida/GameLoop).

**Play:** https://ohemida.github.io/ToonLoop

## Modes

- **Infinity:** endless rounds in six categories, including Zoom, worth up to 130,000 points. The hosted Infinity leaderboard restarted on 5 December 2026 with server-scored rounds. Correct answers extend your streak across rounds. A wrong answer or skip resets it. For Characters, naming all four earns one streak point. Account records use the default pool and are saved on the server. Guest records stay on the device.
- **Category loop:** endless rounds of a single category.
- **Daily quiz:** the same questions for signed-in players on each server, one attempt per account, on the leaderboard. From 5 December 2026 it includes Zoom as a sixth category (up to 130,000 points). The server only sends what has been unlocked, so answers and full images can't be read from the page. Resets at midnight UTC on both backends. The account streak counts consecutive Daily completions. The local server also offers device-only guest practice.
- **Archive:** replay earlier daily quizzes (from 1 December 2026) with the questions everyone got that day.
  Practice only: no leaderboard, shards or streak.
- **Ranked Duels:** challenge an accepted friend or join quick match. Both players get five identical questions with 30 seconds each. Scores and Elo ratings are calculated on the server.
- **Themed packs and Hardcore:** play five questions from a curated pack, or try five hard questions with 15 seconds each, no clues and audio-only music. Ranked challenges have their own leaderboards. Earn the Hardcore finisher badge with 30,000 points.
- **Party rooms / Co-op Infinity:** play together; in Co-op the team shares answers live.
- **Achievements:** sign in to unlock milestones from verified results. Selected milestones pay a one-time Loop Shard bonus.
- **Installable app:** install ToonLoop from your browser. The app shell and catalogue load offline. Opt into Daily reminders in Account settings.
- **Shop:** frames, titles, name colours, banners, effects and themes bought with Loop Shards from daily play.

## Categories and scoring

A round is worth up to 100,000 points. Dailies from 5 December 2026 and Infinity rounds add Zoom, for up to 130,000.

| Category   | Questions                     | Scoring                                          |
| ---------- | ----------------------------- | ------------------------------------------------ |
| Scenes     | Easy, Medium, Hard            | 10,000 each; each of three clues costs 2,500     |
| Characters | Three sets of four characters | 2,000 per name plus 500 per cartoon              |
| Posters    | Easy, Medium, Hard            | 5,000 each; a second poster costs 2,500          |
| Logos      | Easy, Medium, Hard            | 5,000 each; a sharper logo costs 2,500           |
| Toondle    | Up to 22 guesses              | 10,000 on guesses 1–3, then minus 500 per guess  |
| Zoom       | Easy, Medium, Hard            | 10,000 each; each of three zoom-outs costs 2,500 |

Series and films are separate entries: a film of a show has its own title.

## Cartoon data

The pool (`data/pool.json`, browser copy `data/pool-lite.json`) is built by `scripts/build_toon_pool.mjs`:

- [TMDB](https://www.themoviedb.org/): the most-voted animated series and films from Western countries, with titles,
  year, studio, network, rating, genres, keywords, summaries, textless scenes and posters, and title logos
  (needs `TMDB_API_KEY`)
- [Wikidata](https://www.wikidata.org/): each show's [Fandom](https://www.fandom.com/) wiki
- Fandom: the portrait of each main character from the show's wiki

```bash
node scripts/build_toon_pool.mjs          # cached in .runtime/pool-build/; --refresh refetches
node scripts/split_pool.mjs               # browser copy and lazy summaries
```

Images load from TMDB and Fandom while playing. All cartoons, characters and images belong to their respective
rights holders. ToonLoop is not affiliated with TMDB, Wikidata or Fandom. This product uses the TMDB API but is not
endorsed or certified by TMDB.

## Architecture

- **Client:** static files (`index.html`, `app.js`, `assets/`, `styles.css`) served by GitHub Pages.
- **Backend:** Supabase Auth, PostgreSQL and one Edge Function (`supabase/functions/toonloop`, shared logic in
  `cloud/`) for accounts, the daily quiz, leaderboards, friends, rewards, rooms and the archive.
  Setup: [supabase/README.md](supabase/README.md). Deploy it with the **Deploy ToonLoop Supabase function**
  workflow after changing `cloud/`, `supabase/` or the pool.
- **Local server (optional):** `server.py` runs everything locally with SQLite instead of Supabase.

## Run locally

```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
python -m pip install -r requirements.txt
python server.py                                    # http://localhost:8097
```

For Daily reminders, set `TOONLOOP_VAPID_PUBLIC_KEY` and `TOONLOOP_VAPID_PRIVATE_KEY` before starting the server.
Use the unpadded base64url P-256 keys produced by the Web Push library. The local server checks for pending
notifications every 15 minutes while it is running.

## Checks

```bash
node --test tests/*.test.js
python -m unittest discover -s tests -p 'test_*.py'
```

After changing any `.js` or `.css` file, run `node scripts/stamp_assets.mjs`: it gives every script and stylesheet a
content hash in `index.html` / `admin.html`, so browsers never mix old and new files.

## Privacy and security

No ads, analytics or tracking cookies; only strictly necessary browser storage. Details are on the site's privacy,
cookies, terms and legal pages. Report security issues privately as described in [SECURITY.md](SECURITY.md).
