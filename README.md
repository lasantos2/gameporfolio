# Luis Santos — Portfolio

A single-page portfolio for **Luis Santos**, gameplay software developer.
Plain HTML, CSS and a little vanilla JavaScript: **no framework, no build step, no dependencies**.
The folder deploys to Vercel exactly as it sits here.

> An earlier, Go-generated multi-page portfolio lives at `F:\portfolio`. This folder is a
> self-contained static replacement built for Vercel, with the game list pulled from the itch.io
> desktop app on this machine and each public itch.io page.

---

## What's inside

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero, games, selected work, experience, toolkit, about, contact |
| `styles.css` | All styling. Design tokens (colour, type, spacing) are in `:root` at the top |
| `main.js` | Mobile nav, scroll reveal, scrollspy, screenshot lightbox, copy-email, footer year |
| `404.html` | Themed "page not found" page — Vercel serves it automatically for unknown paths |
| `vercel.json` | Clean URLs plus cache and security headers |
| `favicon.svg` | `>_` mark in the site colours |
| `assets/fonts/` | Self-hosted Space Grotesk, Inter, JetBrains Mono (all SIL Open Font License) |
| `assets/img/games/` | Game covers: 3 real itch.io screenshots (WebP) + 3 original SVG illustrations |
| `assets/img/shots/` | Extra Kawaii Shoot Em Up screenshots for the lightbox |
| `assets/img/og-image.png` | 1200 × 630 social share card |
| `assets/Luis_Santos_Resume.pdf` | The résumé linked from the header and contact section |

---

## Preview locally

The page uses root-relative URLs (`/styles.css`, `/assets/...`), so serve it over HTTP instead of
double-clicking `index.html`:

```sh
python -m http.server 4173
# open http://localhost:4173
```

Any static server works (`npx serve .`, VS Code Live Server, etc.).

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

```sh
npx vercel          # first run: links this folder and makes a preview deploy
npx vercel --prod   # production deploy
```

Accept the defaults: **no framework, no build command, output directory is the project root**.
`vercel.json` is picked up automatically.

### Option B — Git + Vercel dashboard

```sh
git init
git add .
git commit -m "Portfolio site"
# push to a new GitHub / GitLab repository, then:
```

1. Go to <https://vercel.com/new> and import the repository.
2. Framework preset: **Other**. Build command: leave empty. Output directory: leave default.
3. **Deploy.** Every push to `main` redeploys.

### After the first deploy

- **Social cards:** in `index.html`, change the `og:image` and `twitter:image` values from
  `/assets/img/og-image.png` to the full URL (for example
  `https://your-project.vercel.app/assets/img/og-image.png`). Scrapers ignore relative URLs.
  Optionally add `<meta property="og:url" content="https://your-project.vercel.app/">`.
- **Custom domain (optional):** Vercel → Project → Settings → Domains. Nothing in this folder needs
  to change.
- **Add the live URL** to LinkedIn and the résumé where the old portfolio/placeholder was.

---

## Where the content came from

- **Games** — read from the itch.io desktop app's local library
  (`C:\Users\lasan\AppData\Roaming\itch\db\butler.db`, account *AppleTruffle*), then from each public
  page on <https://appletruffle.itch.io> for the description, jam, genre, tags and screenshots.
  Only the six published games are on the site. Drafts / unpublished projects in the app
  (Village Life, Laika's Escape, GodotTest, Zen Garden, WASMTEST) are deliberately left out.
- **Screenshots** — MovieMadness, Fire Performer and Kawaii Shoot Em Up use real itch.io images,
  resized and converted to WebP (82–84 quality). Wan Wan Magical Girl, Wave Defender and
  Abandoned Island have no artwork on itch.io, so their covers are original SVG illustrations in
  `assets/img/games/`.
- **Experience, toolkit, education** — `ResumeHelp\Luis_Santos_Resume.txt` (the November 2026
  rewrite). The two `[X]` placeholders in that draft were left out rather than guessed.
- **About and "open to" wording** — condensed from `FindJob\linkedin-profile.md` and
  `content/site.yaml` in the older portfolio.

---

## Editing

- **Copy:** everything is directly in `index.html`; one `<section>` per nav item (`#games`, `#work`,
  `#experience`, `#skills`, `#about`, `#contact`).
- **Colours, fonts, spacing:** the `:root` block at the top of `styles.css`.
- **Add a game:** copy an `<article class="game-card">` block, then change the image, jam chip,
  meta line, title, description, tags, role and itch.io link. Drop a new cover in
  `assets/img/games/` (16:9 or wider, about 1280 px wide).
- **Résumé:** replace `assets/Luis_Santos_Resume.pdf` keeping the same filename.
- **Social links:** `ls-sw` (LinkedIn), `appletruffle` (itch.io) and
  `lasantos.personal@gmail.com` appear in the hero, contact section and `schema.org` block.
- **No `vercel.json` needed:** delete it if you prefer Vercel's defaults.

## Worth double-checking before publishing

1. The résumé PDF in `assets/` includes a **phone number**. Swap or remove it if you would rather
   not publish that on the open web.
2. Facts pulled from the résumé/LinkedIn: *8+ years of C++*, *six years at Lockheed Martin*,
   role dates and *"open to gameplay, tools and engine programming roles"*. Adjust if anything has
   changed since.
3. Three of the six covers are illustrations, not gameplay captures — swap in real screenshots when
   you have them.
4. Point `og:image` / `twitter:image` at the deployed URL (see above).
# gameporfolio
