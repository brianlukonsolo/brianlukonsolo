# Gallery artwork source

The profile README uses six linked PNG covers so the complete card remains clickable after GitHub sanitizes Markdown/HTML. All covers are 900 × 630 pixels and retain their project name and Open page affordance in the image. Alt text repeats the repository name and link purpose. The README uses inline linked covers: three columns fit the desktop profile, while narrow screens wrap the cards into a readable single column.

`gallery.html` and `gallery.css` are the editable artwork. Open the HTML locally for the three-column gallery preview. `render.mjs` uses Node.js and Playwright to regenerate `assets/*.png` and `gallery-preview.png`. Install Playwright in the working environment and run:

```sh
node source/render.mjs
```

If Playwright is installed elsewhere, `PLAYWRIGHT_MODULE` can point to its JavaScript module URL. No remote service or generated screenshot is used as project functionality: the covers combine existing project artwork with conceptual diagrams.

Existing artwork copied into `assets/source/`:

- `caesar.svg`: CaesarShiftCipher_v1.0.0_2019, `docs/images/logo.svg`.
- `sobek.webp`: Sobek_II, original Java app medallion (also in `docs/site/medallion.webp`).
- `lua.svg`: lua-blockchain, `docs/site/logo.svg`.
- `neural.svg`: SingleLayerNeuralNetwork, the live site’s `docs/web/img/logo.svg`.
- `neural-site-cover.svg`: the live site’s original `docs/web/img/cover-art.svg`, used directly with its navy/blue palette.
- `human.webp`: Human-Body-Injury-Generator, `assets/logo.webp`; the cover crops its existing skull illustration.
- `mcp.svg`: mcp-server-examples, `docs/site/logo.svg`.

The neural-network cover uses the exact illustration and logo from the live site, with no replacement purple artwork. Candlesticks, block links, pulse traces and protocol connections are decorative concept art, not application screenshots or claimed measurement results. The native pinned repositories are managed separately by GitHub and are not modified by this README.

Gallery order: top row Caesar Shift, Human Body Injury Generator, Sobek II; bottom row Single Layer Neural Network, MCP examples, Lua blockchain. The README image query version refreshes GitHub’s image cache when cover artwork changes.
