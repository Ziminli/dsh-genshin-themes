# Changelog

## 1.2.2 — 2026-12-28

- Widened the default DSH compatibility declaration to `>=0.2.0-0`, including DSH 0.4.x and future compatible major/minor releases.

- Prevent missing-client startup failures on script-free GitHub installs by shipping a small client entry and resolving local WebP assets through DSH.

- Added Klee with 14 animations and reduced-motion stills. She hugs Dodoco during breaks, crafts a toy-like Jumpy Dumpty while working and summons up to three Jumpy Dumpties for active subagents.

- Fixed a missing client entry that could prevent Harness from starting after a GitHub installation. The client and local WebP assets now ship in Git and npm without requiring install scripts.
- Added recovery instructions and a clean-checkout packaging test. Replace affected GitHub installs with the npm package or the attached release tarball.

## 1.2.0 — 2026-12-24

- Refined Zhongli and Venti’s walking animations and Aether’s head alignment. Regional wallpapers now lead the market preview gallery.

- Added Paimon with 14 animations and reduced-motion stills. She flies instead of walking, charts a constellation while working and summons up to three guiding stars for active subagents.
- Added Diluc with 14 animations and reduced-motion stills. A falcon perches on his glove while he works, and he summons up to three Pyro flames for active subagents.
- Added Ganyu with 14 animations and reduced-motion stills. She writes in a ledger while working and summons up to three Ice Lotuses for active subagents.
- Added Raiden Shogun (Ei) with 14 animations and reduced-motion stills. She meditates while working and summons up to three Electro sigils for active subagents.

## 1.1.0 — 2026-12-22

- Added Venti, Aether and Lumine, each with 14 animations and reduced-motion stills.
- Choose a custom color for each region and restore any of its five previous colors. Resetting one region preserves its color history.
- Strengthened light-mode tints and added an optional setting to match the quest sidebar to the region color.
- The generated client is included in the installable package. Build it locally when working from a Git checkout.

## 1.0.2 — 2026-12-22

- Added English and Simplified Chinese guides with light and dark sidebar previews, wallpaper and glass controls, and a companion animation gallery.
- Renamed the third wallpaper option to Landscape (风景画) without changing saved selections. Clarified artwork credits in settings and documentation.

## 1.0.1 — 2026-12-21

Renamed the plugin to Genshin Themes (`@lizimin/dsh-genshin-themes`). Remove `@lizimin/dsh-teyvat-themes` before installing the new package. Local preference keys and artwork are unchanged.

## 1.0.0 — 2026-12-21

First public release of Teyvat themes for DeepSeek Harness.

- Choose from eight regional palettes and 24 wallpapers with light and dark variants. Each region remembers its wallpaper.
- Import a local picture or adjust blur and transparency across seven interface areas.
- Select Zhongli, Kamisato Ayaka or Xiao. Each companion has 14 animations, including reactions to session state and running subagents.
- English and Simplified Chinese controls, reduced-motion stills and browser-local preferences. No external requests or install scripts.
