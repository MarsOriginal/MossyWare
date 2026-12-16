<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/svg/horizontal-reversed.svg" />
    <img src="brand/svg/horizontal-color.svg" width="360" alt="MossyWare" />
  </picture>
</p>

<p align="center">We make our own apps, and build websites and software for businesses.<br/>做自己的应用，也帮你做。</p>
<p align="center"><a href="https://mossyware.com">mossyware.com</a></p>

---

MossyWare is a small software studio. Our day planner Orbit (日晷) 1.0 is on the App Store, our Android tablet notebook [Foldray](https://github.com/MarsOriginal/Foldray-Releases) is available as an APK, our team board Varde is live at [varde.mossyware.com](https://varde.mossyware.com), our local file-sharing app Stabbur is in preview, our first game Svalbard Rhapsody is in development, and we build websites and apps for clients.

This repository holds the source of [mossyware.com](https://mossyware.com): a bilingual (English / 简体中文) homepage, Orbit support and privacy pages. The checked-in HTML is ready for GitHub Pages. Rebuilding the homepage requires only Node.js.

## Projects

### Orbit: *Plan less. Focus more.*

A day planner for iPhone and Android with time blocks, a focus timer with lo‑fi and singing-bowl sounds generated on the device, and a daily almanac. Version 1.0 adds iPhone widgets and Calendar sync, and is [on the App Store](https://apps.apple.com/app/orbit-plan-focus/id6824755213). On a Chinese home screen it is called 日晷.

<p align="center">
  <img src="docs/orbit/01-tour.jpg" width="190" alt="First-run tour" />
  <img src="docs/orbit/02-day.jpg" width="190" alt="Day" />
  <img src="docs/orbit/03-focus.jpg" width="190" alt="Focus" />
  <img src="docs/orbit/04-almanac.jpg" width="190" alt="Almanac" />
</p>

<p align="center"><sub>v1.0 · <a href="https://apps.apple.com/app/orbit-plan-focus/id6824755213">on the App Store</a> · iPhone and Android · English · 简体中文 · 繁體中文 · Chinese name 日晷 · <a href="https://mossyware.com/orbit">support</a> · <a href="https://mossyware.com/orbit/privacy">privacy</a></sub></p>

| | |
|---|---|
| **Day** | A timeline of the day. Drag a new block onto it, move it by its edge, resize it from the bottom, drop it back in the tray or the bin. A week strip on top and a one-tap *Focus* nudge when a block is happening now. |
| **Focus** | An orbit-ring countdown driven by wall-clock time, so it stays right in the background. Optional *lo‑fi* and *singing bowl* soundscapes. Every sound is synthesised on the device with the Web Audio API, so nothing is downloaded. |
| **Almanac** | A wall-calendar leaf for each day. In Chinese: 宜 / 忌, the twelve double-hours, solar terms, moon phase with a classical verse and a daily 签. In English: moon phase, sun sign, a tarot card, lucky colour and number. |
| **Reminders** | Local notifications before a block starts and when a focus session ends. |
| **Calendar and widgets** | *Add to Calendar* mirrors blocks into a calendar named Orbit, one way. iPhone widgets show the day, the focus timer and the almanac on the Home Screen and Lock Screen. |
| **Privacy** | Works as a guest with no account. Sync is optional and encrypted on the phone; the server stores ciphertext only. No ads, no analytics. |
| **Adaptive layout** | A side rail replaces the tab bar on wide windows (iPhone Duo inner display, Split View, tablets) and in landscape. |

<p align="center">
  <img src="docs/orbit/05-wide.jpg" width="300" alt="Wide window with side rail" />
  &nbsp;
  <img src="docs/orbit/06-landscape.jpg" width="420" alt="Landscape focus" />
</p>

Built with React 18, Vite and Capacitor 8 for the native shells; Web Audio for all sound; `lunar-javascript` for the almanac. Orbit's own source is kept private.

### Foldray

Foldray is a local notebook for Android 8.0+ tablets. Start a dated note, draw, highlight or type, then export the whole notebook as a PDF. The editable originals stay on the device. The [public release](https://github.com/MarsOriginal/Foldray-Releases/releases) (0.2.1) still installs as Brette Notebook (折页).

<p align="center">
  <img src="assets/foldray/moon-en.webp" width="820" alt="Foldray’s Moon journal with a floating pen palette and handwritten notes beside a first quarter moon" />
</p>

The Moon journal preview comes from the 0.3.0 development build. Select **Try the pen** on the homepage to draw in the browser. Strokes stay in memory and disappear on reload.

### Varde: *a team board that shows what nobody has touched*

A team kanban board in the browser, live at [varde.mossyware.com](https://varde.mossyware.com): sign up, start a team and invite the others. It keeps working when the connection drops.

<p align="center">
  <img src="assets/varde/moss-en.webp" width="360" alt="Moss grows thicker on Varde cards left untouched for 9, 18 and 40 days" />
</p>

*Varde* is Norwegian for a cairn, the pile of stones that marks a path. Each card is a stone, and a card nobody has touched for 7, 14 or 30 days grows a band of moss along its edge. Once a week, **Review** gathers every mossy card so you can keep going, look again in a week, or archive.

<p align="center">
  <img src="docs/varde/quickadd.jpg" width="260" alt="One line of text becomes a card with a due date, a person and a label" />
</p>
<p align="center"><img src="docs/varde/review.jpg" width="620" alt="The weekly moss review" /></p>

| | |
|---|---|
| **Offline** | Changes are kept on the device and sync when the server is back. When two people change the same thing, everyone ends up with the same result. |
| **One-line cards** | `fix pump seal by friday @sam #urgent` becomes a card with a due date, person and label. |
| **Teams** | Accounts, invite codes, and owner / admin / member roles. |
| **Lists get heavy** | Give a list a card limit; over it, the list shows its weight instead of blocking you. |
| **Languages** | English and 简体中文, light and dark mode. |

<p align="center"><sub>Live at <a href="https://varde.mossyware.com">varde.mossyware.com</a>, open sign-up · React, TypeScript, Node's built-in SQLite · Varde's source is kept private.</sub></p>

### Stabbur

Stabbur shares a folder on a Mac or Windows PC with paired browsers on the same local network. Scan a one-time QR code to send a file from your phone. The original stays on the host, so you can download it later from another paired device while the host is awake. Currently in private preview.

<p align="center">
  <img src="docs/stabbur/desktop.jpg" width="620" alt="Stabbur on Windows showing stored files and folder controls" />
  <img src="assets/stabbur/mobile-en.webp" width="176" alt="Stabbur file transfers in a phone browser" />
</p>

### Svalbard Rhapsody · 斯瓦尔巴狂想曲

Our first game, named after the Arctic islands of Svalbard. In development; details to follow.

## Websites and software for clients

We design and build websites and web and mobile apps, then host and maintain them.

| | Client | What we did |
|---|---|---|
| <a href="https://tealog.com.au"><img src="docs/cases/tealog.jpg" width="320" alt="TEALOG homepage with a painted tea table and a link to the shop" /></a> | **TEALOG 3.0**<br/>[tealog.com.au](https://tealog.com.au) | Online shop for a Melbourne tea brand that sources directly from Fujian. Version 3.0 is a redesign as a tea journal: each tea is a numbered entry, and the brewing guide keeps a log of every steep. |
| <a href="https://joyful-outdoors.com"><img src="docs/cases/joyful.jpg" width="320" alt="JOYFUL GROUP homepage" /></a> | **JOYFUL GROUP**<br/>[joyful-outdoors.com](https://joyful-outdoors.com) | Company site for an outdoor-wear OEM / ODM manufacturer with factories in China, Myanmar and Bangladesh. |

Get in touch: [marsli2000@outlook.com](mailto:marsli2000@outlook.com)

## This site

```
src/page.html     page template ({{key}} = text from strings.mjs, {{@var}} = set by the build)
src/pad.html      Foldray sketch and tools, included by the homepage template
src/strings.mjs   all copy, English and Simplified Chinese
scripts/build.mjs renders the pages below, plus structured data
index.html        English page, https://mossyware.com/        (generated)
zh/index.html     Chinese page, https://mossyware.com/zh/     (generated)
404.html          not-found page                                (generated)
sitemap.xml       both pages with hreflang alternates           (generated)
robots.txt        points crawlers at the sitemap
styles.css        design tokens, layout, animations
main.js           navigation, language preference, Orbit views and footer date
assets/studio/    procedural canvas lighting and motion controls
assets/foldray/   app icon, Moon journal screenshots and local writing demo
assets/fonts/     self-hosted Geist and licence
assets/           product and client screenshots, interaction assets
brand/            logo kit (see below), favicon.svg, og-image.png
docs/             additional images for this README
favicon.ico, apple-touch-icon.png, site.webmanifest   browser and home-screen icons
CNAME             custom domain for GitHub Pages
```

**Editing copy:** change `src/strings.mjs` (and `src/page.html` for structure), then rebuild and commit the generated files:

```bash
node scripts/build.mjs            # needs Node 18+; no dependencies
python3 -m http.server 8000       # preview at http://localhost:8000 and /zh/
```

Every key must exist in both languages; the build stops if one is missing.

**Languages:** English lives at `/` and Chinese at `/zh/`, each a complete static page, so search engines index both. They point at each other with `hreflang` tags. On a first visit, a browser set to Chinese is sent from `/` to `/zh/`. Once a visitor uses the language switch, their choice is remembered.

**SEO:** each page has its own title, description, canonical URL and Open Graph tags. They also carry JSON-LD structured data covering the organisation, its services, the page and the FAQ. The sitemap is listed in `robots.txt`.

**Deploying:** enable GitHub Pages on `main` (root folder). The `CNAME` file points it at `mossyware.com`. At the DNS provider, add the four GitHub Pages `A` records for the apex domain and a `CNAME` for `www` pointing to `marsoriginal.github.io`.

**Secrets:** this repository is public. Keys, `.env` files, keystores and credentials are ignored by `.gitignore`; keep them out of commits.

## Brand

The logo kit lives in [`brand/`](brand); [`brand/README.txt`](brand/README.txt) has the full usage notes and [`brand/board.png`](brand/board.png) shows every variant.

| | |
|---|---|
| Colours | near-black `#1A1A17`, moss `#4A5D3A`, moss on dark `#7A9163`, off-white `#F4F3EE` |
| Type | Geist Medium for the wordmark (SIL OFL 1.1, see `brand/LICENSE-OFL-Geist.txt`) |
| `svg/`, `png/` | mark, small mark, wordmark, horizontal and stacked lockups, each in color / mono / reversed |
| `icon/` | app icons (light, dark), favicons, Apple touch icons |

Use `mark-small-*` below 48 px; the full mark is for 48 px and up. Reversed files go on dark backgrounds.

The dark site uses the reversed lockup, with a moss green accent on a near-black ground. The small mark remains the favicon. The hero draws a seeded grain field with Canvas 2D. Only highlights animate after the initial render. The control in its corner pauses the animation. It also stops offscreen, in hidden tabs and under reduced motion.

The motion layer and pointer spotlight in [assets/motion](assets/motion/) and [assets/moments](assets/moments/) use the [MIT-licensed](assets/motion/LICENSE) taste-skill components. See [assets/fonts/LICENSE](assets/fonts/LICENSE) for the Geist webfont licence.

---

<sub>Site code: MIT (see [LICENSE](LICENSE)). Orbit, Foldray, Varde, Stabbur, Svalbard Rhapsody, client names and screenshots © their respective owners.</sub>
