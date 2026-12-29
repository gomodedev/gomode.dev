#!/usr/bin/env bash
# Renders social/card.html to the PNG link preview public/social/og.png, in the light palette, with Google Chrome.

set -euo pipefail

script_dir="$(CDPATH='' cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
readonly script_dir
repo_root="$(CDPATH='' cd -- "$script_dir/.." && pwd)"
readonly repo_root

google-chrome --headless --blink-settings=preferredColorScheme=1 --force-device-scale-factor=1 --window-size=1200,630 \
  --screenshot="$repo_root/public/social/og.png" "file://$repo_root/social/card.html"
