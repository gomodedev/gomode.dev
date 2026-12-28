#!/usr/bin/env python3
"""Import this website’s referenced Android, caic, and mddb screenshots from their owning repositories.

This site’s Git-tracked pages decide which captures it needs. Each referenced
capture must exist in its owning repository and be a WebP image. Native scenes
come from Go Mode's e2e/screenshots/android, and glasses-<scene>.webp is a still from
the animation e2e/screenshots/glasses/<scene>.webp; product scenes come
from the real caic and mddb frontend screenshot suites, using their sample data. The site's
public/screenshots then holds exactly those files; Git restores it if a copy is
interrupted.
"""

import argparse
import pathlib
import shutil
import subprocess
import sys

from check_screenshots import ROOT, is_webp, referenced

REPOSITORIES = ROOT.parent
SOURCE = REPOSITORIES / "gomode/e2e/screenshots/android"
PRODUCT_CAPTURES = {
    f"{name}-{theme}.webp": REPOSITORIES / f"{source}-{theme}.webp"
    for name, source in (
        ("caic-mobile", "caic/e2e/screenshots/frontend/mobile/voice-session"),
        ("caic-tasks", "caic/e2e/screenshots/frontend/desktop/overview-voice"),
        ("mddb-editor", "mddb/e2e/screenshots/docs/document-voice-session"),
    )
    for theme in ("light", "dark")
}
GLASSES_SOURCE = REPOSITORIES / "gomode/e2e/screenshots/glasses"
# The frame of each glasses animation to show, counted from 0. The source loops forever, and a page
# has no control to pause it.
GLASSES_FRAMES = {"glasses-voice-widget.webp": 3}
GLASSES_CAPTURES = {name: GLASSES_SOURCE / name.removeprefix("glasses-") for name in GLASSES_FRAMES}


def extract_frame(source: pathlib.Path, frame: int, destination: pathlib.Path) -> None:
    """Write one composited frame of an animated WebP as a lossless still, with ImageMagick."""
    subprocess.run(
        ["magick", str(source), "-coalesce", "-swap", f"0,{frame}", "-delete", "1--1", "-strip"]
        + ["-define", "webp:lossless=true", str(destination)],
        check=True,
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.parse_args()
    destination = ROOT / "public/screenshots"
    try:
        names = referenced()
        if not names:
            raise ValueError(f"{ROOT} references no screenshots")
        sources = {name: (PRODUCT_CAPTURES | GLASSES_CAPTURES).get(name, SOURCE / name) for name in sorted(names)}
        for name, path in sources.items():
            if not path.is_file():
                raise ValueError(f"{name} is referenced by {ROOT.name} but missing from {path}")
            if not is_webp(path):
                raise ValueError(f"{path.name} is not a WebP image")
        destination.mkdir(parents=True, exist_ok=True)
        for stale in destination.iterdir():
            if stale.name not in names:
                stale.unlink()
        for name, path in sources.items():
            if name in GLASSES_FRAMES:
                extract_frame(path, GLASSES_FRAMES[name], destination / name)
            else:
                shutil.copyfile(path, destination / name)
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        print(f"publish_screenshots: {error}", file=sys.stderr)
        return 1
    print(f"Published {len(names)} captures to {destination}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
