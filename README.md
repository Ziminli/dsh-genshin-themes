# Genshin Themes

An unofficial Genshin-inspired plugin for DeepSeek Harness **0.3.0-rc.3 or compatible 0.3.x**. Choose a landscape from eight regions or use a local picture. Pair any light or dark palette with one of three floating companions: Zhongli, Kamisato Ayaka or Xiao. No external requests, game fonts, audio, model calls or runtime dependencies.

## Install

In DeepSeek Harness, open **Plugins → Add plugin** and enter `@lizimin/dsh-genshin-themes`. Alternatively, download the [release archive](https://github.com/Ziminli/dsh-genshin-themes/releases/latest), verify its SHA-256 checksum and extract it. Select the extracted `package` directory as a local plugin. Remove any development copy first to avoid duplicate registrations.

Open **Genshin Themes → Region** in the sidebar. Choose a region to enable the theme. **Harness default** restores the native palette.

![All 24 wallpapers](docs/regional-wallpapers.jpg)

| Region | Third wallpaper |
| --- | --- |
| Mondstadt | Classic |
| Liyue | Painted |
| Inazuma | Classic |
| Sumeru | Classic |
| Fontaine | Painted |
| Natlan | Painted |
| Nod-Krai | Classic |
| Snezhnaya | Painted |

## Companions · animation gallery

Each companion has fourteen animations, including both walking directions. Switch characters under **Genshin Themes → Companion**. Your choice is saved with your other view settings.

### 钟离 · Zhongli

| Idle | Tea break | Sleeping | Walking | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/zhongli/idle.gif) | ![Tea break](docs/gifs/zhongli/tea.gif) | ![Sleeping](docs/gifs/zhongli/sleep.gif) | ![Walking](docs/gifs/zhongli/walk.gif) | ![Dragging](docs/gifs/zhongli/held.gif) |
| **Greeting** | **Working** | **Awaiting input** | **Turn ended** | **Error** |
| ![Greeting](docs/gifs/zhongli/wave.gif) | ![Working](docs/gifs/zhongli/working.gif) | ![Awaiting input](docs/gifs/zhongli/waiting.gif) | ![Turn ended](docs/gifs/zhongli/done.gif) | ![Error](docs/gifs/zhongli/error.gif) |

[Open the complete Zhongli motion gallery](docs/zhongli-gallery.gif). These looping GIFs come from the same artwork as the plugin, not screen recordings. The sheet fits whole cycles into 12 seconds. In chat the summon plays once, and the green check accompanies a single forward nod.

### 神里绫华 · Kamisato Ayaka

| Idle | Tea break | Sleeping | Walking | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/ayaka/idle.gif) | ![Tea break](docs/gifs/ayaka/tea.gif) | ![Sleeping](docs/gifs/ayaka/sleep.gif) | ![Walking](docs/gifs/ayaka/walk.gif) | ![Dragging](docs/gifs/ayaka/held.gif) |
| **Greeting** | **Working** | **Awaiting input** | **Turn ended** | **Error** |
| ![Greeting](docs/gifs/ayaka/wave.gif) | ![Working](docs/gifs/ayaka/working.gif) | ![Awaiting input](docs/gifs/ayaka/waiting.gif) | ![Turn ended](docs/gifs/ayaka/done.gif) | ![Error](docs/gifs/ayaka/error.gif) |

[Open the complete Ayaka motion gallery](docs/ayaka-gallery.gif). A Cryo snowflake orbits her at rest, and her idle line is a quiet snowfall.

### 魈 · Xiao

| Vigil | Almond tofu | Meditation | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Vigil](docs/gifs/xiao/idle.gif) | ![Almond tofu](docs/gifs/xiao/tea.gif) | ![Meditation](docs/gifs/xiao/sleep.gif) | ![Walking left](docs/gifs/xiao/walk.gif) | ![Dragging](docs/gifs/xiao/held.gif) |
| **Nod** | **Spear guard** | **Glowing butterfly** | **Salute** | **Yaksha mask** |
| ![Nod](docs/gifs/xiao/wave.gif) | ![Spear guard while working](docs/gifs/xiao/working.gif) | ![Glowing butterfly while awaiting input](docs/gifs/xiao/waiting.gif) | ![Salute at turn end](docs/gifs/xiao/done.gif) | ![Yaksha mask on error](docs/gifs/xiao/error.gif) |

[Open the complete Xiao motion gallery](docs/xiao-gallery.gif) or [see Xiao walking right](docs/gifs/xiao/walk-right.gif). Click Xiao and select **Offer almond tofu** to trigger his break.

### 指挥子代理 · Direct subagents

| | 1 active | 2 active | 3 or more active |
| :--- | :---: | :---: | :---: |
| Zhongli | ![One stele](docs/gifs/zhongli/command1.gif) | ![Two steles](docs/gifs/zhongli/command2.gif) | ![Three steles](docs/gifs/zhongli/command3.gif) |
| Ayaka | ![One ice shard](docs/gifs/ayaka/command1.gif) | ![Two ice shards](docs/gifs/ayaka/command2.gif) | ![Three ice shards](docs/gifs/ayaka/command3.gif) |
| Xiao | ![One jade spear](docs/gifs/xiao/command1.gif) | ![Two jade spears](docs/gifs/xiao/command2.gif) | ![Three jade spears](docs/gifs/xiao/command3.gif) |

Zhongli raises stone steles, Ayaka summons ice shards and Xiao summons jade spears. Each object represents one running subagent, up to three. Waiting for input, turn end and errors take priority. Once all subagents stop, the companion resumes their working animation if the main session is still running.

Open **Genshin Themes → Companion** and select a count under **Direct subagents** to replay the effect. Previews never start agents. Turning off animation or enabling system reduced motion shows matching stills.

## Use

1. Open **Genshin Themes** at the end of the left sidebar’s panel shortcuts (mountain and star icon). **Back to chat** returns to the conversation. The same settings remain available under **Plugins → Genshin Themes**. Turn **Quest-style workspace sidebar** on or off independently of scenery.
2. Choose a **Region** from the quest list. Under the panorama, choose **Standard 1** (default), **Standard 2**, or the region’s retained **Classic** or **Painted** scene. If using a custom image or no scenery, click **Show regional artwork** first. The same choices appear under **Wallpaper & glass → Scenery → Regional artwork**. Each region remembers its own selection across light and dark modes. Previously saved Painted choices carry over where available; other regions start on Standard 1.
3. In **Wallpaper & glass**, select the illustration, custom picture or no scenery. Choose **Clear** for a sharp, full-strength picture, **Balanced** for everyday use or **Focus** for dense text. Hold **Alt+Shift+H** to hide the picture temporarily.
4. **Add your picture** accepts PNG/JPEG/WebP up to 32 MiB and 64 megapixels. Files over 2 MiB are optimized locally to a WebP or JPEG copy (up to 3072 pixels on the long side, reducing further if necessary). The original stays unchanged. The resulting image is previewed locally; it is never uploaded. One custom picture is shared across regions. Importing while Harness default is selected activates Liyue as a starting palette. **Delete my picture** removes its browser storage entry and restores the preset.
5. Use **Atmosphere** for coordinated surfaces or **Subtle** for base/sidebar tint only. **Settings → Appearance** still owns light/dark/system. Selects and options explicitly follow that color scheme.
6. Pick **Zhongli**, **Kamisato Ayaka** or **Xiao** under **Companion**. Drag the companion or focus it and use arrows (Shift for larger steps). Click for a break, greetings, **Take a walk**, **Stay here** or hide. Walking pauses while hovered or interacting. Animation must be enabled and OS reduced motion off. Manual position is saved separately under `dsh.teyvat-themes.pet-position.v1` and shared by all three companions.
7. **Reset theme & companion** restores Harness colors, disables scenery by selecting Harness default and restores companion defaults. It keeps the imported picture; delete it separately if desired. Disabling/uninstalling removes all plugin surfaces and its token layer.

The first install leaves the Harness palette unchanged and enables the quest sidebar and floating companion. Preferences use `dsh.teyvat-themes.view.v1`; one optional image uses `dsh.teyvat-themes.image.v1`. Both are browser-local presentation data, not session facts or profile configuration. Same-origin tabs synchronize. Disabling does not erase remembered settings or images. Browser-local does not mean encrypted or isolated from other same-origin code; avoid sensitive pictures.

## Wallpaper & glass

To bring back a saved picture after selecting Harness default, select **Scenery → My picture**. This restores the picture with Liyue as the starting palette. If the main visibility is zero, **Show wallpaper** restores it without changing the other sliders. If the picture is missing from storage, use **Add your picture** again.

Each card has a percentage and **0–60 px** blur. The wallpaper percentage sets visibility. The other percentages set how much shows through each panel, not the opacity of its text. Focus a slider to preview its effect using the current picture. The sample is illustrative: actual panels may also sit over other surfaces. **Reset glass** returns just these sliders to Balanced.

For a sharp landscape, set **Wallpaper → Blur** to **0 px** (the Clear and Balanced default). Focus intentionally softens the image. Sidebars and text panels have separate blur controls, so you can keep them frosted without blurring the main wallpaper.

| Region | Clear | Balanced | Focus |
| --- | --- | --- | --- |
| Wallpaper | 100% · 0 px | 90% · 0 px | 38% · 5 px |
| Left sidebar | 60% · 25 px | 34% · 18 px | 10% · 12 px |
| Right sidebar | 52% · 28 px | 28% · 20 px | 8% · 14 px |
| Chat header & tabs | 42% · 20 px | 24% · 14 px | 8% · 8 px |
| Input card | 36% · 28 px | 25% · 20 px | 6% · 10 px |
| Settings dialog | 32% · 20 px | 20% · 16 px | 8% · 8 px |
| Conversation text | 30% · 8 px | 20% · 5 px | 8% · 3 px |

Each sidebar has its own **0–100%** transparency. The old shared values initially populate both cards; select a preset to adopt new values. The left setting covers resting quest rows; selected and hovered rows keep a solid highlight. The right setting covers dock backgrounds, file navigation and the conversation side panel. Terminals, diffs and editors may retain opaque content for readability. Use **No scenery** to hide all wallpaper surfaces.

## Implementation and limits

One `theme.overrideTokens` layer changes surfaces. The wallpaper sits behind the app frame rather than over lettering. The main transcript, chat controls and native Settings dialog use translucent fills. Native modal masks, narrow drawers, global plugin pages and some nested cards, tools and editors keep their original fills. The glass effects depend on Harness 0.3.0-rc.3 layout attributes. Reduced transparency and forced colors disable wallpaper styling.

The companion floats inside Harness. With walking off, move the pointer away and leave the menu closed for 8 idle seconds to see a tea break or Xiao’s almond tofu. Inspired by [Deepy's activity states](https://github.com/Nwflower/dsh-claude-style#deepseek), the companion reacts to session status without reading message bodies. A turn-end gesture indicates that the turn ended, not that the task succeeded. An error gesture indicates a reported failure. No Deepy artwork or code is bundled.

The runtime uses animated WebPs and matching stills from `assets/motions/<id>/`. Character names, lines and action labels are localized in `src/client.js`. The GIFs above are previews, not runtime assets.

## Development

No dependencies or install scripts. Run `node build.mjs`, `node test.mjs` and `node test-runtime.mjs`. The build combines `src/`, `palettes.json`, `assets/backgrounds/` and every `assets/motions/<character>/` folder into the standalone module-loader artifact `client.js`; React comes from Harness. To install elsewhere, use **Plugins → Add plugin → Local directory** and select this directory.

The 16 user-supplied standard images are converted locally with `python tools/import-standard.py <folder>` before rebuilding. Supply `<region>_1` and `<region>_2` as PNG, JPEG or WebP. The importer accepts both `nodkrai` and `nod-krai`, preserves aspect ratios, limits images to 3840 × 2160 without upscaling, and creates a dimmed version for dark mode. The original downloads are not needed at runtime. The standard wallpapers are not covered by the plugin’s MIT license.

The optional wallpaper importer uses Pillow; the application has no Python dependency. The npm archive embeds all runtime images in the client. The source assets and preview galleries are in the GitHub repository.

## Attribution

Unofficial fan project, not affiliated with or endorsed by HoYoverse. Genshin Impact, its names and artwork belong to their respective owners. The MIT license applies to original software contributions, not third-party artwork, wallpapers, character designs, embedded images or GIFs. This release does not grant separate rights to reuse those assets. Use only custom images you have permission to use.

## Verification limits

Static tests cover eight palettes, 128 text/surface contrast pairs **before scenic compositing**, preserved native action colors, metadata/resources and JavaScript syntax. Non-rendering service tests cover preference normalization, image-format guards, theme layer replacement/reset, storage failures, cross-tab updates and disposal. These are not visual tests. Actual light/dark rendering, custom-file interaction, scenery compositing, narrow widths, keyboard behavior and character appearance remain manual checks.
