<!-- Developed by Syed Muhammad Tayyab -->
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=140&color=0:FFB020,50:FF5A6E,100:8A5CFF&section=header&text=Developed%20by%20Syed%20Muhammad%20Tayyab&fontSize=22&fontColor=FFFFFF&fontAlignY=36&animation=fadeIn" alt="Developed by Syed Muhammad Tayyab" width="100%" />

<img src="docs/assets/banner.svg" alt="Wanderframe — Travel by landscape" width="100%" />

<a href="https://github.com/Syed-Muhammad-Tayyab/wanderframe-v2">
  <img src="https://readme-typing-svg.demolab.com?font=Bricolage+Grotesque&weight=700&size=24&duration=3200&pause=900&color=FF5A6E&center=true&vCenter=true&width=760&lines=A+cinematic+tourism+website+built+around+real+photographs;Five+landscapes%3A+peaks%2C+waters%2C+coast%2C+forests%2C+meadows;Pinned+scroll+stories%2C+3D+photo+ring%2C+smooth+scrolling;Bright%2C+fast%2C+accessible+and+fully+responsive" alt="Typing intro" />
</a>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
</p>
<p>
  <img src="https://img.shields.io/badge/Lenis-smooth_scroll-FF5A6E?style=flat-square" alt="Lenis" />
  <img src="https://img.shields.io/badge/Motion-page_transitions-8A5CFF?style=flat-square" alt="Motion" />
  <img src="https://img.shields.io/badge/Images-AVIF_%2B_WebP-20C9A6?style=flat-square" alt="AVIF + WebP" />
  <img src="https://img.shields.io/badge/Port-3000-FFB020?style=flat-square" alt="Port 3000" />
  <img src="https://img.shields.io/badge/Node-%E2%89%A520.19-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node 20.19+" />
  <img src="https://img.shields.io/badge/License-MIT-13202D?style=flat-square" alt="MIT licence" />
  <img src="https://img.shields.io/github/last-commit/Syed-Muhammad-Tayyab/wanderframe-v2?style=flat-square&color=22C3EE" alt="Last commit" />
</p>

<p>
  <a href="#-about">About</a> •
  <a href="#-features">Features</a> •
  <a href="#-gallery">Gallery</a> •
  <a href="#-getting-started">Getting started</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-deployment">Deploy</a> •
  <a href="#-faq">FAQ</a>
</p>

</div>

---

<details>
<summary><b>📑 Table of contents</b></summary>

- [🌄 About](#-about)
- [✨ Features](#-features)
- [🖼️ Gallery](#️-gallery)
- [🧰 Tech stack](#-tech-stack)
- [🏗️ Architecture](#️-architecture)
- [🎬 Motion & 3D](#-motion--3d)
- [🗂️ Project structure](#️-project-structure)
- [🎨 Design system](#-design-system)
- [🚀 Getting started](#-getting-started)
- [⚙️ Environment variables](#️-environment-variables)
- [✏️ Editing content](#️-editing-content)
- [📸 Adding photos & video](#-adding-photos--video)
- [☁️ Deployment](#️-deployment)
- [♿ Accessibility & performance](#-accessibility--performance)
- [🗺️ Roadmap](#️-roadmap)
- [❓ FAQ](#-faq)
- [🤝 Contributing](#-contributing)
- [📜 License & credits](#-license--credits)
- [👨‍💻 Developer](#-developer)

</details>

---

## 🌄 About

**Wanderframe** is a premium, photography-led tourism website. Instead of organising travel by country, it organises it by **landscape** — the light and scenery you want to stand in — and builds each page around real photographs and film.

| | |
|---|---|
| 🏔️ **High peaks** | Rock walls, cloud lines and the small huts beneath them |
| 💧 **Still waters** | Clear lakes, mirrored trees and slow water at dusk |
| 🌊 **Open coast** | Breaking surf, leaning palms and empty evening beaches |
| 🍂 **Autumn forests** | Larch gold, maple red and quiet roads under the canopy |
| 🦌 **Wild meadows** | Deer at dusk, finches on thistles, grass in the wind |

> [!NOTE]
> Every destination fact on the site is general and verifiable. Real place names, maps and live weather switch on automatically when you add verified coordinates (see [Editing content](#️-editing-content)).

---

## ✨ Features

| Area | What you get |
|---|---|
| 🎥 **Cinematic hero** | Full-screen photo on desktop, muted looping video on mobile, viewfinder frame, line-by-line headline reveal, parallax on scroll |
| 📌 **Pinned landscape index** | The section pins while each landscape opens from a small viewfinder to full screen; the next one previews in the centre |
| 🎞️ **Film section** | Scroll-driven clip-path reveal, play/pause control, plays only while on screen |
| ↔️ **Horizontal experiences rail** | Pinned sideways scroll on desktop with inner image parallax; native swipe with snap on touch |
| 🌐 **3D photo ring** | React Three Fiber ring of every photograph — drag or scroll to turn, click a photo to open its landscape; lazy-loaded |
| 🔎 **Search** | Site-wide search overlay (press <kbd>/</kbd>) across destinations, experiences and the guide |
| 🧭 **Filters** | Destination search, season and activity filters kept in the URL (`?season=Autumn`) |
| 🖼️ **Lightbox gallery** | Editorial grid with keyboard controls (← → Esc) and photo credits |
| 🗺️ **Map + live weather** | OpenStreetMap embed and Open-Meteo weather per destination — no API keys |
| ✉️ **Forms** | Validated contact form with spam honeypot and a newsletter sign-up, sent to any JSON form endpoint |
| 🌈 **Bright theme** | White base with sunrise, lagoon and dawn gradients |
| ♿ **Accessible** | Reduce-motion fallbacks, focus-trapped dialogs, skip link, visible focus, live status messages |
| ⚡ **Fast** | AVIF + WebP at 5 sizes, blur placeholders, code-split routes, lazy 3D, self-hosted fonts |

### Pages

| Route | Page |
|---|---|
| `/` | Home: hero, landscape index, film, experiences rail, photo ring, about teaser, newsletter |
| `/destinations` | All landscape collections with search and filters |
| `/destinations/:slug` | Overview, best time to visit, gallery, film, what to look for, tips, map & weather, related trips |
| `/experiences` | Adventure, nature, cultural, historical, mountain, family, luxury, photography |
| `/guide` | Planning, seasons, getting around, local attractions, safety, travelling lightly |
| `/about` | Story, mission, vision, aims, photographer credits |
| `/contact` | Contact form and details |
| `*` | Friendly 404 |

---

## 🖼️ Gallery

<div align="center">

| Home hero | Pinned landscape index |
|:---:|:---:|
| <img src="docs/assets/screenshots/home-hero.jpg" alt="Home hero" width="100%" /> | <img src="docs/assets/screenshots/landscape-index.jpg" alt="Pinned landscape index" width="100%" /> |
| **Film section** | **Experiences rail** |
| <img src="docs/assets/screenshots/film.jpg" alt="Film section" width="100%" /> | <img src="docs/assets/screenshots/experiences-rail.jpg" alt="Experiences rail" width="100%" /> |
| **3D photo ring** | **About teaser** |
| <img src="docs/assets/screenshots/photo-ring.jpg" alt="3D photo ring" width="100%" /> | <img src="docs/assets/screenshots/about-teaser.jpg" alt="About teaser" width="100%" /> |
| **Destinations** | **Destination detail** |
| <img src="docs/assets/screenshots/destinations.jpg" alt="Destinations" width="100%" /> | <img src="docs/assets/screenshots/destination-detail.jpg" alt="Destination detail" width="100%" /> |
| **Gallery** | **Experiences** |
| <img src="docs/assets/screenshots/gallery.jpg" alt="Gallery" width="100%" /> | <img src="docs/assets/screenshots/experiences.jpg" alt="Experiences" width="100%" /> |
| **Travel guide** | **About** |
| <img src="docs/assets/screenshots/travel-guide.jpg" alt="Travel guide" width="100%" /> | <img src="docs/assets/screenshots/about.jpg" alt="About" width="100%" /> |
| **Contact** | **Footer** |
| <img src="docs/assets/screenshots/contact.jpg" alt="Contact" width="100%" /> | <img src="docs/assets/screenshots/footer.jpg" alt="Footer" width="100%" /> |

<details>
<summary><b>📱 Mobile screens</b></summary>
<br />

| Home | Landscape index | Destination | Guide |
|:---:|:---:|:---:|:---:|
| <img src="docs/assets/screenshots/mobile-home.jpg" alt="Mobile home" width="200" /> | <img src="docs/assets/screenshots/mobile-index.jpg" alt="Mobile landscape index" width="200" /> | <img src="docs/assets/screenshots/mobile-destination.jpg" alt="Mobile destination" width="200" /> | <img src="docs/assets/screenshots/mobile-guide.jpg" alt="Mobile guide" width="200" /> |

</details>
</div>

---

## 🧰 Tech stack

| Layer | Technology | Used for |
|---|---|---|
| ⚛️ UI | **React 19** + **React Router 7** | Components, code-split routes, `<title>`/meta per page |
| ⚡ Build | **Vite 8** | Dev server on port 3000, production build |
| 🎨 Styling | **Tailwind CSS 4** + custom design system | Utilities plus tokens in `src/styles/index.css` |
| 🎬 Animation | **GSAP 3** + **ScrollTrigger** + `@gsap/react` | Timelines, pins, scrubs, horizontal scroll |
| 🧈 Scrolling | **Lenis** | Smooth scrolling synced to GSAP's ticker |
| 🔁 Transitions | **Motion** (`motion/react`) | Gradient curtain between pages |
| 🌐 3D | **Three.js** + **React Three Fiber** + **Drei** | Interactive photo ring |
| 🔤 Fonts | **Bricolage Grotesque** + **Newsreader** (self-hosted) | Display and editorial body type |
| 🗺️ Map | **OpenStreetMap** embed | Destination maps (no key) |
| ⛅ Weather | **Open-Meteo** API | Live weather (no key) |
| 🖼️ Assets | Python **Pillow** + **FFmpeg** | AVIF/WebP variants, video encoding |

---

## 🏗️ Architecture

```mermaid
flowchart LR
  A[main.jsx] --> B[BrowserRouter]
  B --> C[SmoothScroll<br/>Lenis + GSAP ticker]
  C --> D[App]
  D --> E[Header<br/>search · menu]
  D --> F[AnimatePresence<br/>page curtain]
  D --> G[Footer]
  F --> H[Home]
  F --> I[Destinations]
  F --> J[Destination detail]
  F --> K[Experiences]
  F --> L[Guide]
  F --> M[About]
  F --> N[Contact]
  H --> H1[Hero] & H2[LandscapeIndex] & H3[FilmSection] & H4[ExperienceRail] & H5[ContactSheet]
  H5 -. lazy .-> R[three/PhotoRing<br/>R3F + Drei]
  J --> LP[LocationPanel]
  LP -. fetch .-> OM[(Open-Meteo)]
  LP -. iframe .-> OSM[(OpenStreetMap)]
  N -. POST .-> FS[(Form endpoint)]
  subgraph data [src/data]
    S1[landscapes.js] --- S2[experiences.js] --- S3[guide.js] --- S4[site.js] --- S5[media.json]
  end
  data --> D
```

```mermaid
journey
  title A visitor's path through Wanderframe
  section Discover
    Land on the cinematic hero: 5: Visitor
    Scroll through the five landscapes: 5: Visitor
    Watch the beach film: 4: Visitor
  section Choose
    Filter destinations by season: 4: Visitor
    Open a landscape and browse the gallery: 5: Visitor
    Read best time and safety tips: 4: Visitor
  section Act
    Read the travel guide: 4: Visitor
    Subscribe or send a message: 3: Visitor
```

---

## 🎬 Motion & 3D

<details>
<summary><b>How each effect works</b></summary>
<br />

| Effect | Where | How |
|---|---|---|
| Smooth scrolling and anchor scrolling | Everywhere | Lenis, driven by `gsap.ticker`, feeding `ScrollTrigger.update` |
| First-visit intro | App load | Viewfinder corners close on the wordmark, panel lifts away (once per session) |
| Headline reveal | Heroes | Lines split into masks; GSAP slides each line up |
| Hero viewfinder + parallax | Home | Frame tightens on load; media drifts at 18% scroll speed |
| **Pinned landscape index** | Home | `pin: true` + scrubbed timeline; each layer's `clip-path` opens from `inset(34% 39%)` to `inset(0)`; snaps to each landscape |
| Film reveal | Home | Scrubbed `clip-path` from a rounded inset to full frame |
| Horizontal rail | Home | Pinned `x` tween; inner images use `containerAnimation` for parallax |
| 3D photo ring | Home | Curved `CylinderGeometry` cards, cover-fit textures, drag inertia + scroll rotation; renders only while visible |
| Circle reveal | About teaser | Scrubbed `clip-path: circle()` |
| Image reveals | Galleries | Clip-path opens on enter, scale settles |
| Magnetic buttons | Main buttons | `gsap.quickTo` toward the pointer (fine pointers only) |
| Page transitions | Route change | Motion `AnimatePresence` with a sunrise-gradient curtain |

With **reduce motion** on, Lenis is off, pins and scrubs are skipped, the landscape index becomes a plain list, the photo ring becomes a grid, and video doesn't autoplay.

</details>

---

## 🗂️ Project structure

```text
📦 wanderframe
├── 📁 .github
│   ├── 📁 ISSUE_TEMPLATE          🐞 bug report · 💡 feature request
│   ├── 📁 workflows/ci.yml        ✅ lint + build on every push
│   └── 📄 PULL_REQUEST_TEMPLATE.md
├── 📁 docs/assets                 🖼️ README banner, palette, screenshots
├── 📁 public
│   ├── 📁 media
│   │   ├── 📁 images              🏞️ 15 photos × AVIF + WebP × up to 5 widths
│   │   └── 📁 video               🎞️ beach film: MP4 1080/720, WebM, posters
│   ├── 🔖 favicon.svg
│   ├── 🔁 _redirects              Netlify SPA fallback
│   └── 🤖 robots.txt
├── 📁 scripts
│   ├── 🐍 optimize_images.py      responsive variants + blur placeholders
│   └── 🎬 encode_video.sh         MP4 / WebM / poster encoding
├── 📁 src
│   ├── 📁 components              Header, Footer, Img, Gallery, VideoPlayer, SearchOverlay…
│   ├── 📁 data                    ✏️ all editable content (landscapes, experiences, guide, site)
│   ├── 📁 lib                     GSAP setup, Lenis provider, media, search, forms
│   ├── 📁 pages                   one file per route
│   ├── 📁 sections/home           Hero, LandscapeIndex, FilmSection, ExperienceRail, ContactSheet, AboutTeaser
│   ├── 📁 styles/index.css        🎨 design tokens + components
│   ├── 📁 three/PhotoRing.jsx     🌐 React Three Fiber scene
│   ├── ⚛️ App.jsx
│   └── ⚛️ main.jsx
├── 📄 ASSETS.md                   photo inventory, credits, missing assets
├── 📄 index.html
├── ⚙️ vite.config.js              port 3000
├── ⚙️ vercel.json · netlify.toml  deploy configs
├── 📄 .gitattributes              LF line endings, binary rules
└── 📄 package.json
```

---

## 🎨 Design system

<div align="center">
<img src="docs/assets/palette.svg" alt="Colour palette" width="100%" />
</div>

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `#FFFFFF` | Page background |
| `--color-cloud` | `#F3F7FB` | Soft surfaces |
| `--color-ink` | `#13202D` | Text and headings |
| `--color-slate` | `#4E5D6C` | Secondary text |
| `--color-accent` | `#E0245E` | Active states |
| `--grad-sunrise` | `#FFB020 → #FF5A6E → #8A5CFF` | Buttons, wordmark, rules |
| `--grad-lagoon` | `#22C3EE → #20C9A6 → #A3E635` | Alternate rules, accents |
| `--grad-dawn` | `#EAF7FF → #FFF0F4 → #FFF7E2` | Light sections |

**Type:** Bricolage Grotesque (variable width, display) · Newsreader (serif, body).
**Motif:** camera viewfinder corners frame every key photograph.

---

## 🚀 Getting started

> [!IMPORTANT]
> Requires **Node.js 20.19+ or 22.12+**. Check with `node -v`.

```bash
# 1. Clone
git clone https://github.com/Syed-Muhammad-Tayyab/wanderframe-v2.git
cd wanderframe-v2

# 2. Install
npm install

# 3. Build
npm run build

# 4. Run
npm run dev          # → http://localhost:3000
```

| Command | What it does | URL |
|---|---|---|
| `npm run dev` | Development server with hot reload | http://localhost:3000 |
| `npm run build` | Optimised production build in `dist/` | — |
| `npm run preview` / `npm start` | Serves the production build | http://localhost:3000 |
| `npm run lint` | Lints `src/` with oxlint | — |

> [!TIP]
> The port is fixed to **3000**. If you see *"Port 3000 is already in use"*, close the other app or terminal and run the command again.
> On Windows, run commands from the folder that contains `package.json` (check with `dir package.json`).

---

## ⚙️ Environment variables

Copy `.env.example` to `.env`:

| Variable | Purpose |
|---|---|
| `VITE_FORM_ENDPOINT` | URL the contact form POSTs JSON to (for example a [Formspree](https://formspree.io) form URL) |
| `VITE_NEWSLETTER_ENDPOINT` | Optional separate URL for newsletter sign-ups; falls back to `VITE_FORM_ENDPOINT` |

> [!WARNING]
> Anything prefixed `VITE_` is bundled into public JavaScript. Use only public form endpoints here — never secrets.

Without these, both forms still validate input and tell visitors the form isn't connected yet. The map and weather need no keys.

---

## ✏️ Editing content

All content lives in **`src/data/`**:

| File | Edit it to change |
|---|---|
| `site.js` | Brand name, developer credit, contact email / phone / address (empty values stay hidden), social links, navigation |
| `landscapes.js` | The five destination collections: text, seasons, activities, highlights, tips, gallery, **location** |
| `experiences.js` | The eight experience types |
| `guide.js` | Travel guide sections |
| `media.json` | Generated image data — edit alt text here if needed |

Add a verified location to turn on the map and live weather for that page:

```js
location: { name: 'Place, Region, Country', lat: 46.5, lng: 11.7, note: 'How to get there.' }
```

---

## 📸 Adding photos & video

```bash
# Images (Python 3 + Pillow 11.3+ with AVIF support)
python3 scripts/optimize_images.py "/path/to/originals" public src/data/media.json

# Video (FFmpeg)
scripts/encode_video.sh /path/to/clip.mp4
```

Add each new photo to the `ASSETS` list in `scripts/optimize_images.py` first. The script outputs 480 / 960 / 1440 / 2048 / 2560 px AVIF + WebP, a blur placeholder and a dominant colour. See **[ASSETS.md](ASSETS.md)** for the full inventory.

---

## ☁️ Deployment

🌍 **Live on GitHub Pages:** https://syed-muhammad-tayyab.github.io/wanderframe-v2/

Every push to `main` deploys through [`pages.yml`](.github/workflows/pages.yml). One-time setup: **Settings → Pages → Source → GitHub Actions**.

<details open>
<summary><b>▲ Vercel</b></summary>

1. Import the repo at [vercel.com/new](https://vercel.com/new) — framework preset **Vite**.
2. Add the environment variables.
3. Deploy. `vercel.json` already has the SPA rewrites and long-term media caching.

</details>

<details>
<summary><b>◆ Netlify</b></summary>

1. New site from Git → build command `npm run build`, publish directory `dist`.
2. `netlify.toml` and `public/_redirects` handle routing and caching.

</details>

<details>
<summary><b>📦 Any static host</b></summary>

Run `npm run build` and upload `dist/`. Configure every route to fall back to `/index.html`.

</details>

---

## ♿ Accessibility & performance

- ✅ Respects **prefers-reduced-motion** throughout.
- ✅ Skip link, visible focus rings, labelled controls, focus-trapped search and lightbox.
- ✅ Live regions for search results, filter counts and form status.
- ✅ Every image has written alt text; the video has a label and a pause button.
- ⚡ Responsive AVIF/WebP with `srcset`, blur placeholders and dominant colours (no layout shift).
- ⚡ Routes are code-split; the 3D ring (~250 kB gzipped) loads only near its section and stops rendering off-screen.
- ⚡ Videos play only while visible and never autoplay with reduced motion.
- ⚡ Fonts are self-hosted variable fonts.

---

## 🗺️ Roadmap

- [x] Cinematic home with pinned landscape index and 3D photo ring
- [x] Destinations with search, filters and detail pages
- [x] Experiences, travel guide, about and contact pages
- [x] Bright white + gradient theme
- [x] Optimised AVIF/WebP assets and compressed video
- [x] Map and live weather (activates with verified coordinates)
- [ ] Verified place names and coordinates for each collection
- [ ] Landscape-format (16:9) hero video for desktop
- [ ] Hotel and stay listings with real photographs
- [ ] Urdu translation
- [ ] CMS for editing content without code

---

## ❓ FAQ

<details>
<summary><b>Why aren't real place names shown?</b></summary>
<br />
The supplied photographs carry no location data, and the site only publishes facts that can be verified. Add verified locations in <code>src/data/landscapes.js</code> and the map and weather appear automatically.
</details>

<details>
<summary><b>npm install fails with ENOENT on Windows</b></summary>
<br />
Your terminal is in the wrong folder, or the folder was replaced while the terminal was open. Close the terminal, open the folder that contains <code>package.json</code>, type <code>cmd</code> in the Explorer address bar, and run the commands again.
</details>

<details>
<summary><b>Port 3000 is already in use</b></summary>
<br />
Another app or terminal is using it. Close it, or stop the other server with <kbd>Ctrl</kbd>+<kbd>C</kbd>, then run <code>npm run dev</code> again.
</details>

<details>
<summary><b>The contact form says it isn't connected</b></summary>
<br />
Set <code>VITE_FORM_ENDPOINT</code> in <code>.env</code> (locally) or in your host's environment settings, then rebuild.
</details>

<details>
<summary><b>The 3D ring doesn't appear</b></summary>
<br />
It needs WebGL. On devices without it, or with reduce motion on, the site shows a photo grid instead.
</details>

---

## 🤝 Contributing

Contributions are welcome. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** and the **[Code of Conduct](CODE_OF_CONDUCT.md)**, then open a pull request. Security issues: see **[SECURITY.md](SECURITY.md)**.

---

## 📜 License & credits

Source code: **[MIT](LICENSE)** © 2026 Syed Muhammad Tayyab.

Photographs and video remain the property of their photographers and are used under the Unsplash and Pexels licences:

| Photographer (as named in the source files) | Source |
|---|---|
| Sarmat Batagov · Petra Reid · Michal Petras · Matsvei Liatkouski · Anna Khromova · Sumaid Pal Singh Bakshi | Unsplash |
| pakkontrack · yashbhardwaj18 · imangholamiyan · selimkrdy · Rupinder Singh · tobiandchris · nbasak · Kathleen E | Pexels |
| Hilltop viewpoint image | Unsplash+ |
| Beach film (source file `16938164_1080_1920_30fps.mp4`) | Supplied by the developer |

Fonts: Bricolage Grotesque and Newsreader (SIL Open Font License) via Fontsource. Map © OpenStreetMap contributors. Weather by Open-Meteo.com.

---

## 👨‍💻 Developer

<div align="center">

<img src="https://img.shields.io/badge/Developed_by-Syed_Muhammad_Tayyab-FF5A6E?style=for-the-badge" alt="Developed by Syed Muhammad Tayyab" />

**Syed Muhammad Tayyab**
BSCS (Information Security) · FUUAST Islamabad · Web & full-stack developer

<a href="https://github.com/Syed-Muhammad-Tayyab"><img src="https://img.shields.io/badge/GitHub-Syed--Muhammad--Tayyab-13202D?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>

⭐ If you like this project, give it a star.

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&height=120&color=0:8A5CFF,50:FF5A6E,100:FFB020&section=footer&text=Developed%20by%20Syed%20Muhammad%20Tayyab&fontSize=18&fontColor=FFFFFF&fontAlignY=72" alt="Developed by Syed Muhammad Tayyab" width="100%" />
