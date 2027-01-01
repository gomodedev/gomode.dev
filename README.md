# gomode.dev

Static Go Mode product website deployed with Cloudflare Workers assets. No server runtime, secrets, waitlist, or persistent browser connection is needed.

```bash
pnpm install --frozen-lockfile
pnpm run fix
pnpm run verify
pnpm run build
pnpm run dev
```

## This site imports screenshots; Go Mode publishes the favicon

Screenshots follow the browser’s light or dark preference. The owning capture pipeline produces both WebP variants together.

The Go Mode repository owns native Android captures and the launcher icon. This website owns screenshot import and host selection. caic and mddb own their real frontend captures. Refresh captures in their owning repository with `make screenshots-update`, then publish the captures this site references and the favicon:

```bash
uv run --locked python scripts/publish_screenshots.py
(cd ../gomode && uv run --locked python scripts/publish_favicon.py ../gomode.dev)
```

Importing screenshots requires sibling `gomode`, `caic`, and `mddb` checkouts. This site’s `scripts/publish_screenshots.py` maps each image to its owning suite; Go Mode does not depend on its host applications.

`public/screenshots` then holds exactly the referenced captures; Git restores it if a copy is interrupted. `pnpm run verify` checks that the committed images match the page references. Site builds do not download browsers, build an APK, or require a sibling checkout.

## Product tour video

`public/videos/` holds the tour that Go Mode's `scripts/tour_video.py` renders from the Android app, with real caic and mddb servers, in both themes. The files are HLS: H.264 for Safari and AV1 for other browsers. `public/tour.js` picks one, and loads hls.js in browsers without HLS, such as Firefox. Preview a change with `--draft` in another directory, and commit only final renders, since each one stays in the history:

```bash
(cd ../gomode && make android-start-emulator)
(cd ../gomode && uv run --locked python scripts/tour_video.py ../gomode.dev/public/videos)
(cd ../gomode && make android-stop-emulator)
```

caic.xyz and mddb.app use the same player, with a landscape and a portrait video. Change `public/tour.js` in all three sites together. To update hls.js, copy `dist/hls.light.min.mjs` and `LICENSE` from its npm package into `public/vendor/`, and change the version in the file name and in `public/tour.js`.

## Link previews

`social/card.html` is the source of `public/social/og.png` (1200×630), the image that a shared link shows. docs.gomode.dev uses the same file. X draws the page title over the bottom left corner, so keep text out of it. After changing the card, the captures it shows, the palette, or the icon, render it with Google Chrome:

```bash
scripts/render_social.sh
```

The same Chrome version and system fonts give a byte-identical file. The committed image uses Chrome 159 and DejaVu Sans.

[Facebook caches images by URL](https://developers.facebook.com/docs/sharing/webmasters/images/). To replace the published image, add or increase a `?v=2` suffix on its URL in this site and in docs.gomode.dev.

## Deployment

The asset-only Worker is named **gomode-dev**. Connect this repository’s `main` branch to it in Cloudflare Workers Builds. Use:

- Build command: `pnpm install --frozen-lockfile && pnpm run build`
- Deploy command: `pnpm exec wrangler deploy`
- Preview command: `pnpm exec wrangler versions upload`
- Build variable: `SKIP_DEPENDENCY_INSTALL=1`

The Cloudflare account must own the `gomode.dev` zone.

`wrangler.jsonc` owns the custom domain and asset routing. `pnpm run build` performs a local dry run and does not publish. `pnpm run deploy` publishes after checks; run it only when publication is intended.

[Cloudflare static assets](https://developers.cloudflare.com/workers/static-assets/) and [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) describe the hosting contract.

## Brand

The palette takes its blues from the Go Mode launcher icon. Text and brand colors meet WCAG AA contrast on the paper and surface colors. The Android shell, standalone gateway, and docs.gomode.dev use the same palette.

| Role          | Light     | Dark      |
| ------------- | --------- | --------- |
| Brand         | `#1d6a96` | `#5cc3e6` |
| Brand strong  | `#174878` | `#8fd6ee` |
| Paper         | `#f4f8fb` | `#0d1a2b` |
| Surface       | `#e4edf3` | `#172a40` |
| Ink           | `#0d2148` | `#eaf2f8` |
| Muted         | `#47596b` | `#bccddb` |
| Text on brand | `#ffffff` | `#0d1a2b` |
| Line          | `#c4d3df` | `#3d536b` |
| Focus         | `#b45309` | `#ffc78f` |
| Accent text   | `#a14a08` | `#ffba75` |

Focus draws the keyboard outline and meets 3:1 against the surrounding surface. The Android voice panel uses Accent text for active tool names to meet 4.5:1 on its tinted surface.
