# ImportNow — website replica (practical assignment)

A from-scratch replica of the reference concept site **https://importnow-concept.vercel.app/**, built as the practical task for the AI role at ImportNow.

- **🔗 Live site:** https://anikesh0001.github.io/importnow-clone/
- **💻 Source:** this repository
- **Reference:** https://importnow-concept.vercel.app/#home

## What it is

A single-page marketing site for an India↔China importing service, rebuilt to match the reference's layout, content and design system: hero with an animated route globe, end-to-end services, a "how it works" flow, industries, a company-licence section, guided China trips, case studies, testimonials, a blog grid, an FAQ, and a quote form — fully responsive, with a mobile menu and a working "get a free quote → WhatsApp" flow.

## Tools used

| Tool | What I used it for |
|---|---|
| **Claude (Claude Code)** | The main AI tool. I used it to (1) analyse the reference site — both in a headless browser (DOM, section copy, design tokens: fonts **Sora + Inter**, accent **#e3241b**, zinc greys) and frame-by-frame from a screen recording to study its motion; (2) generate all the HTML, CSS and JS, including the scroll-driven animations; (3) write the Python that renders the globe. |
| **ffmpeg** | Extracted frames from a screen recording of the reference site (`fps=2` + contact-sheet montages) to replicate its exact transitions: the scroll-pinned "Watch your order travel" shipping journey, the rotating globe with glowing route arcs, and the trade-route marquee. Also used for asset prep. |
| **Python + Pillow/NumPy** | Rendered the hero **globe as an original image**: an orthographic projection of a public-domain NASA "Blue Marble" equirectangular texture, centred on Asia so China and India face the viewer. |
| **Vanilla HTML / CSS / JS** | No framework or build step — chosen so the site is fast, dependency-free and trivial to host/read. A CSS custom-property design system drives the theme; a single `requestAnimationFrame` scroll handler drives the pinned journey (ship position, step card, day counter, progress bar), reveal animations, the scroll-progress bar and active-nav highlighting. |
| **GitHub Pages** | Hosting the live site. |

## How it was built

1. **Studied the reference** — captured its structure, every section's copy, and its design tokens (colours, type scale, spacing, card styles).
2. **Rebuilt from scratch** — semantic HTML in `index.html`, a design-system stylesheet in `styles.css` (Sora headings, Inter body, red accent, light/dark sections, cards), and `script.js` for the mobile menu, scroll-reveal animations, FAQ accordion, active-nav highlighting, and the quote form that composes a pre-filled WhatsApp message.
3. **Original globe** — rather than copy an asset, I rendered the Earth myself from public-domain NASA imagery (see `assets/globe.png`).

## Run locally

```bash
# any static server works — no build step
python3 -m http.server 8080
# open http://localhost:8080
```

## Structure

```
index.html     all sections + inline SVG icons
styles.css     design system + responsive layout
script.js      menu, scroll reveals, FAQ, quote→WhatsApp
assets/globe.png   Asia-centred Earth (original render, NASA Blue Marble source, public domain)
```

## Transitions (replicated from the reference)

- **Scroll-progress bar** across the top of the page.
- **Hero globe** — rotating Earth with a blue atmosphere glow, floating city chips, pulsing destination markers and animated red route arcs.
- **Trade-route marquee** — an infinite horizontal ticker of China → India lanes.
- **Scroll-pinned "Watch your order travel from China to India"** — the signature section: the section pins while you scroll, a container ship sails China → India, the step card cycles through the 6 stages, and the progress bar counts Day 0 → Day 35.
- **Scroll-reveal** fade-and-rise on every section with a per-card stagger, plus card hover-lift and an animated nav underline.

## Notes

- Layout, content, design and **motion** are replicated to match the reference; the globe is an **original render** (not lifted from the reference).
- `noindex` is set so this draft isn't indexed by search engines.
