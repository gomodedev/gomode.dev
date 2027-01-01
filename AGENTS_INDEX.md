# File index

Generated from first-line comments by `scripts/update_agents_file_index.py`. Do not edit below the heading.

- `AGENTS.md`: Go Mode product website
- `README.md`: gomode.dev
- `pnpm-workspace.yaml`: pnpm workspace configuration.
- `public/screenshots.js`: Keep full-size links in sync with the image selected by each responsive picture.
- `public/style.css`: Go Mode landing page foundations, product tour player, responsive product sections, and real host and native capture galleries.
- `public/tour.js`: Play the product tour once while in view, until the visitor takes over: AV1 outside Safari, hls.js without HLS.
- `pyproject.toml`: Python tool environment and Ruff configuration for repository scripts.
- `scripts/check-staged.sh`: Checks that the staged snapshot has a current AGENTS_INDEX.md.
- `scripts/check_screenshots.py`: Own screenshot references and WebP validation, and check this site's committed capture inventory.
- `scripts/install-git-hooks.sh`: Configures this checkout to run the repository's versioned Git hooks.
- `scripts/lint_binaries.py`: Lint git-tracked files for unexpected binary data and executable files.
- `scripts/publish_screenshots.py`: Import this website’s referenced Android, caic, and mddb screenshots from their owning repositories.
- `scripts/render_social.sh`: Renders social/card.html to the PNG link preview public/social/og.png, in the light palette, with Google Chrome.
- `scripts/update_agents_file_index.py`: AGENTS_INDEX.md generation, first-line topic validation
