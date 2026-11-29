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
| **Claude (Claude Code)** | The main AI tool. I used it to (1) analyse the reference site in a headless browser — pull its DOM structure, section copy and computed design tokens (fonts: **Sora + Inter**, accent **#e3241b**, zinc greys); (2) generate all the HTML, CSS and JS; (3) write the Python that renders the globe. |
| **Python + Pillow/NumPy** | Rendered the hero **globe as an original image**: an orthographic projection of a public-domain NASA "Blue Marble" equirectangular texture, centred on Asia so China and India face the viewer. |
| **Vanilla HTML / CSS / JS** | No framework or build step — chosen so the site is fast, dependency-free and trivial to host/read. A CSS custom-property design system drives the theme. |
| **ffmpeg** | Image processing during asset prep. |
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

## Notes

- Layout, content and design are replicated to match the reference; the globe is an **original render** (not lifted from the reference).
- Contact details (WhatsApp number, email) are placeholders — swap `910000000000` and the email for the real ones.
- `noindex` is set so this draft isn't indexed by search engines.
