# Go Mode product website

This repository owns gomode.dev, a static product website hosted with Cloudflare Workers assets. The standalone [Go Mode repository](https://github.com/gomodedev/gomode) owns the Android shell, Go host contracts, browser integration, MCP/OAuth transport, voice gateway, and capture producer.

## Last synced

The page and its Go Mode captures were last reconciled against this upstream version. When updating, review `git log <hash>..HEAD` in gomode, then publish the captures before committing.

| Repo | Tag | Commit | Date |
|---|---|---|---|
| gomode | v0.8.0 | `301cc72fe05220942ff9a0252c45ad73707ee184` | 2026-12-28 |

## Source and validation

Read `/home/user/src/gomode/README.md` and the relevant implementation before changing product claims. Read current [Cloudflare documentation](https://developers.cloudflare.com/workers/static-assets/) before changing Worker configuration.

Install hooks with `scripts/install-git-hooks.sh` before changes. Run `pnpm run fix`, `pnpm run verify`, and `pnpm run build`. This site serves only static files, so it needs no tests and no CI. Add both if it gains Worker code. After a presentation change, look at the page in a browser.

## Captures

Go Mode produces native WebP captures in `e2e/screenshots/android` and glasses animations in `e2e/screenshots/glasses`; the page shows a still of the latter as `/screenshots/glasses-<scene>.webp`. `GLASSES_FRAMES` in `scripts/publish_screenshots.py` selects the frame. Real host frontend captures come from caic’s `e2e/screenshots/frontend` and mddb’s `e2e/screenshots/docs`; these use sample data from their screenshot suites. Publish the captures `public/index.html` references with `uv run --locked python scripts/publish_screenshots.py` from this website checkout. `public/favicon.svg` is generated from the Android launcher icon; publish it with `uv run --locked python scripts/publish_favicon.py ../gomode.dev` from the gomode checkout and never edit it by hand. Builds consume committed captures and never invoke the producer or download tools. Do not hand-edit generated captures.

## File index

[AGENTS_INDEX.md](AGENTS_INDEX.md) maps source files to their topics. Read it to choose which files to open before you list directories or search the repository.
