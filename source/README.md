# Gallery artwork source

The profile README presents **16 featured projects from 140+ personal projects**. The current banner is `assets/showcase-header-sixteen.png`. The original nine linked covers preserve their project names, Open page affordance and **By Brian Lukonsolo** credit after GitHub sanitizes Markdown/HTML. The new three product showcases also carry **Private code** stamps. Native pinned repositories remain separately managed by GitHub and keep their existing order.

The README uses inline linked images at 260px wide. Three columns fit the desktop profile; narrow screens wrap into one readable column. The complete cover is clickable, and alternative text repeats the project name and link purpose. The Art Deco header uses a compact export with 14.9% less height; its wording and generation/edit notes are documented in `header.md`.

## Editable source and rendering

`gallery.html` and `gallery.css` include all sixteen projects. `render.mjs` writes a complete preview plus high-resolution `assets/gallery-*.png` covers. The approved covers are approximately 900px wide; fractional browser coordinates can add a few pixels to an individual export.

Install Playwright in the working environment and run:

```sh
node source/render.mjs
```

To update only the three private-code showcase covers and retain the other six image files byte-for-byte, run `node source/render.mjs legal botis tank`. Their **Private code** stamps use bold high-contrast lettering sized to remain legible when displayed at 260px wide.

When Playwright is installed elsewhere, `PLAYWRIGHT_MODULE` can point to its JavaScript module URL. Rendering uses local files only, with no CDN or remote browser service. Existing cover files and original brand assets remain available as references; the README uses the new `gallery-*` filenames so prior artwork is preserved.

## Artwork provenance

The first six approved covers retain their original artwork and diagrams, with the common author credit added:

- Caesar Shift: original `assets/caesar.png`; the editable project mark is `assets/source/caesar.svg` from the project's `docs/images/logo.svg`.
- Human Body Injury Generator: original `assets/human.png`; `assets/source/human.webp` retains the project's skull artwork.
- Sobek II: original `assets/sobek.png`; `assets/source/sobek.webp` is the original Java application's medallion.
- Single Layer Neural Network: original `assets/neural.png`; `assets/source/neural.svg` and `neural-site-cover.svg` are the live site's actual logo and network illustration.
- MCP examples: original `assets/mcp.png`; `assets/source/mcp.svg` is the project's mark.
- Lua blockchain: original `assets/lua.png`; `assets/source/lua.svg` is the project's mark.

The third row uses approved public-facing brand artwork:

- Legal Contract Highlighter: `assets/source/lch-logo.png`, a new AI-generated Art Deco document/annotation and gold serif mark.
- BOTIS: `assets/source/botis-emblem.png`, the existing project emblem supplied for the approved showcase.
- Tank Crewman V1: `assets/source/tank-crewman-v1-logo.png`, the new AI-generated armour/aircraft logo with **Operational Warfare Simulator** positioning.

Public design briefs for the new logos are recorded in `branding.md`. These are brand illustrations, not application screenshots, gameplay captures or measured results. The source directory includes no private application code, configuration, implementation diagrams or customer records.

## Gallery order and canonical links

1. Human Body Injury Generator · MCbrian 01 · Sobek II.
2. MCP examples · My First Robot · Single Layer Neural Network.
3. Legal Contract Highlighter · BOTIS · Tank Crewman V1.
4. HiveQueen · Hotel Resort SLA Engine · Caesar Shift.
5. AI Discussion Engine · Mad Scientist’s Model Factory · Lua blockchain.
6. Kong Plugins Builder.

The first six canonical Pages addresses retain their exact repository names. The three private-code product pages use the consistent public showcase addresses `legal-contract-highlighter-showcase/`, `botis-showcase/` and `tank-crewman-v1-showcase/` beneath `https://brianlukonsolo.github.io/`.

## My First Robot

The centre card in the second row opens [My First Robot](https://brianlukonsolo.github.io/My-First-Robot/). It shows an eight-second orbit around the reconstructed 2013 robot. The title and credit stay still. The logo card is available for readers who prefer reduced motion.

Run `node source/render-robot.mjs` for the static card. To regenerate both cards, also pass the directory containing the 400 numbered PNG frames from the 50 fps studio render. The script needs Playwright with Chromium and FFmpeg.

## MCbrian 01

The centre card in the first row opens [MCbrian 01](https://brianlukonsolo.github.io/MCbrian-01/). It uses an eight-second studio orbit with a still frame for reduced motion. Run `node source/render-robot.mjs /path/to/frames 400 drone` to render it from 400 full-size frames.
