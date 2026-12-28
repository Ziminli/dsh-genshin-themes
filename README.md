# Genshin Themes

[简体中文](README.zh-CN.md)

An unofficial Genshin-inspired plugin for DeepSeek Harness `>=0.2.0-0`. Choose a landscape from eight regions or use a local picture. Pair any light or dark palette with one of eleven floating companions: Zhongli, Kamisato Ayaka, Xiao, Venti, Aether, Lumine, Raiden Shogun (Ei), Ganyu, Diluc, Paimon or Klee. No external requests, game fonts, audio, model calls or runtime dependencies.

| Region | Scenic variant |
| --- | --- |
| Mondstadt | Meadow |
| Liyue | Stone harbor |
| Inazuma | Island mist |
| Sumeru | Canopy light |
| Fontaine | Canal glow |
| Natlan | Ember valley |
| Nod-Krai | Snowfield |
| Snezhnaya | Frosted lake |

## Scenic wallpapers and glass

[![Eight regional wallpaper scenes](docs/regional-wallpapers.jpg)](docs/regional-wallpapers.jpg)

**Startup warning:** Do not install v1.1.0 or v1.2.0 directly from GitHub commits, tags or automatic source archives. If Market offers a `github:` target, use npm below instead. The source can lack `client.js`, preventing Harness from starting. If affected, use the crash dialog’s backup and disable option, remove the broken copy in Plugins, then install from npm or the attached release `.tgz`. Re-enable any other plugins disabled during recovery.

Open **Plugins → Add plugin** in DeepSeek Harness and enter:

Tune the interface with light or dark palettes and adjustable glass surfaces:

[![Glass preset preview](docs/glass-preview.png)](docs/glass.png) [![Glass panel controls](docs/glass-panels.png)](docs/glass.png)

## Companions · animation gallery

Browse the [companion index](docs/companions.md) for bilingual names and action descriptions: [Zhongli](docs/companions.md#zhongli), [Ayaka](docs/companions.md#ayaka), [Xiao](docs/companions.md#xiao), [Venti](docs/companions.md#venti), [Aether](docs/companions.md#aether), [Lumine](docs/companions.md#lumine), [Raiden](docs/companions.md#raiden), [Ganyu](docs/companions.md#ganyu), [Diluc](docs/companions.md#diluc), [Paimon](docs/companions.md#paimon), [Klee](docs/companions.md#klee), [Nahida](docs/companions.md#nahida). Each companion has fourteen animations, including both walking directions. Switch characters under **Genshin Themes → Companion**. Your choice is saved with your other view settings.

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

### 温迪 · Venti

| Idle | Lyre break | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/venti/idle.gif) | ![Playing the lyre](docs/gifs/venti/tea.gif) | ![Nap](docs/gifs/venti/sleep.gif) | ![Walking left](docs/gifs/venti/walk.gif) | ![Dragging](docs/gifs/venti/held.gif) |
| **Greeting** | **Call the wind** | **Awaiting input** | **Turn ended** | **Error** |
| ![Greeting](docs/gifs/venti/wave.gif) | ![Calling the wind while working](docs/gifs/venti/working.gif) | ![Awaiting input](docs/gifs/venti/waiting.gif) | ![Turn ended](docs/gifs/venti/done.gif) | ![Error](docs/gifs/venti/error.gif) |

[Open the complete Venti motion gallery](docs/venti-gallery.gif) or [see Venti walking right](docs/gifs/venti/walk-right.gif). Click Venti and select **Play the lyre** for a silent musical break.

### 空 · Aether

| Idle | Play cards | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/aether/idle.gif) | ![Play cards](docs/gifs/aether/tea.gif) | ![Nap](docs/gifs/aether/sleep.gif) | ![Walking left](docs/gifs/aether/walk.gif) | ![Dragging](docs/gifs/aether/held.gif) |
| **Greeting** | **Map a route** | **Awaiting input** | **Turn ended** | **Error** |
| ![Greeting](docs/gifs/aether/wave.gif) | ![Map a route](docs/gifs/aether/working.gif) | ![Awaiting input](docs/gifs/aether/waiting.gif) | ![Turn ended](docs/gifs/aether/done.gif) | ![Error](docs/gifs/aether/error.gif) |

[Open the complete Aether motion gallery](docs/aether-gallery.gif) or [see Aether walking right](docs/gifs/aether/walk-right.gif). Click Aether and select **Play cards** for a break.

### 荧 · Lumine

| Idle | Smell a flower | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/lumine/idle.gif) | ![Smell a flower](docs/gifs/lumine/tea.gif) | ![Nap](docs/gifs/lumine/sleep.gif) | ![Walking left](docs/gifs/lumine/walk.gif) | ![Dragging](docs/gifs/lumine/held.gif) |
| **Greeting** | **Trace a constellation** | **Awaiting input** | **Turn ended** | **Error** |
| ![Greeting](docs/gifs/lumine/wave.gif) | ![Trace a constellation](docs/gifs/lumine/working.gif) | ![Awaiting input](docs/gifs/lumine/waiting.gif) | ![Turn ended](docs/gifs/lumine/done.gif) | ![Error](docs/gifs/lumine/error.gif) |

[Open the complete Lumine motion gallery](docs/lumine-gallery.gif) or [see Lumine walking right](docs/gifs/lumine/walk-right.gif). Click Lumine and select **Smell a flower** for a break.

### 雷电将军（影） · Raiden Shogun (Ei)

| Idle | Eat tricolor dango | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/raiden/idle.gif) | ![Eat tricolor dango](docs/gifs/raiden/tea.gif) | ![Nap](docs/gifs/raiden/sleep.gif) | ![Walking left](docs/gifs/raiden/walk.gif) | ![Dragging](docs/gifs/raiden/held.gif) |
| **Wave** | **Meditate with the Electro eye** | **Awaiting input** | **Bow at turn end** | **Fading spark on error** |
| ![Wave](docs/gifs/raiden/wave.gif) | ![Meditate with the Electro eye](docs/gifs/raiden/working.gif) | ![Awaiting input](docs/gifs/raiden/waiting.gif) | ![Bow](docs/gifs/raiden/done.gif) | ![Fading spark](docs/gifs/raiden/error.gif) |

[Open the complete Raiden Shogun motion gallery](docs/raiden-gallery.gif) or [see Ei walking right](docs/gifs/raiden/walk-right.gif). Click Ei and select **Eat tricolor dango** for a break.

### 甘雨 · Ganyu

| Idle | Enjoy Qingxin flowers | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/ganyu/idle.gif) | ![Enjoy Qingxin flowers](docs/gifs/ganyu/tea.gif) | ![Nap](docs/gifs/ganyu/sleep.gif) | ![Walking left](docs/gifs/ganyu/walk.gif) | ![Dragging](docs/gifs/ganyu/held.gif) |
| **Wave** | **Write in a ledger** | **Awaiting input** | **Bow at turn end** | **Missed deadline on error** |
| ![Wave](docs/gifs/ganyu/wave.gif) | ![Write in a ledger](docs/gifs/ganyu/working.gif) | ![Awaiting input](docs/gifs/ganyu/waiting.gif) | ![Bow](docs/gifs/ganyu/done.gif) | ![Missed deadline](docs/gifs/ganyu/error.gif) |

[Open the complete Ganyu motion gallery](docs/ganyu-gallery.gif) or [see Ganyu walking right](docs/gifs/ganyu/walk-right.gif). Click Ganyu and select **Enjoy Qingxin flowers** for a break.

### 迪卢克 · Diluc

| Idle | Drink grape juice | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/diluc/idle.gif) | ![Drink grape juice](docs/gifs/diluc/tea.gif) | ![Nap](docs/gifs/diluc/sleep.gif) | ![Walking left](docs/gifs/diluc/walk.gif) | ![Dragging](docs/gifs/diluc/held.gif) |
| **Nod** | **Falcon on glove** | **Awaiting input** | **Bow at turn end** | **Dying embers on error** |
| ![Nod](docs/gifs/diluc/wave.gif) | ![Falcon on glove](docs/gifs/diluc/working.gif) | ![Awaiting input](docs/gifs/diluc/waiting.gif) | ![Bow](docs/gifs/diluc/done.gif) | ![Dying embers](docs/gifs/diluc/error.gif) |

[Open the complete Diluc motion gallery](docs/diluc-gallery.gif) or [see Diluc walking right](docs/gifs/diluc/walk-right.gif). Click Diluc and select **Drink grape juice** for a break.

### 派蒙 · Paimon

| Hover | Eat a honey roast | Nap | Flying left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Hover](docs/gifs/paimon/idle.gif) | ![Eat a honey roast](docs/gifs/paimon/tea.gif) | ![Nap](docs/gifs/paimon/sleep.gif) | ![Flying left](docs/gifs/paimon/walk.gif) | ![Dragging](docs/gifs/paimon/held.gif) |
| **Wave** | **Chart a constellation** | **Awaiting input** | **Bow at turn end** | **Fading stars on error** |
| ![Wave](docs/gifs/paimon/wave.gif) | ![Chart a constellation](docs/gifs/paimon/working.gif) | ![Awaiting input](docs/gifs/paimon/waiting.gif) | ![Cheer](docs/gifs/paimon/done.gif) | ![Feeling sad](docs/gifs/paimon/error.gif) |

[Open the complete Paimon motion gallery](docs/paimon-gallery.gif) or [see Paimon flying right](docs/gifs/paimon/walk-right.gif). Click Paimon and select **Eat a honey roast** for a break.

### 可莉 · Klee

| Idle | Hug Dodoco | Nap | Walking left | Dragging |
| :---: | :---: | :---: | :---: | :---: |
| ![Idle](docs/gifs/klee/idle.gif) | ![Hug Dodoco](docs/gifs/klee/tea.gif) | ![Nap](docs/gifs/klee/sleep.gif) | ![Walking left](docs/gifs/klee/walk.gif) | ![Dragging](docs/gifs/klee/held.gif) |
| **Wave** | **Craft a Jumpy Dumpty** | **Awaiting input** | **Celebrate at turn end** | **Feeling sad on error** |
| ![Wave](docs/gifs/klee/wave.gif) | ![Craft a Jumpy Dumpty](docs/gifs/klee/working.gif) | ![Awaiting input](docs/gifs/klee/waiting.gif) | ![Celebrate](docs/gifs/klee/done.gif) | ![Feeling sad](docs/gifs/klee/error.gif) |

[Open the complete Klee motion gallery](docs/klee-gallery.gif) or [see Klee walking right](docs/gifs/klee/walk-right.gif). Click Klee and select **Hug Dodoco** for a break.

### 指挥子代理 · Direct subagents

| | 1 active | 2 active | 3 or more active |
| :--- | :---: | :---: | :---: |
| Zhongli | ![One stele](docs/gifs/zhongli/command1.gif) | ![Two steles](docs/gifs/zhongli/command2.gif) | ![Three steles](docs/gifs/zhongli/command3.gif) |
| Ayaka | ![One ice shard](docs/gifs/ayaka/command1.gif) | ![Two ice shards](docs/gifs/ayaka/command2.gif) | ![Three ice shards](docs/gifs/ayaka/command3.gif) |
| Xiao | ![One jade spear](docs/gifs/xiao/command1.gif) | ![Two jade spears](docs/gifs/xiao/command2.gif) | ![Three jade spears](docs/gifs/xiao/command3.gif) |
| Venti | ![One Anemo Crystalfly](docs/gifs/venti/command1.gif) | ![Two Anemo Crystalflies](docs/gifs/venti/command2.gif) | ![Three Anemo Crystalflies](docs/gifs/venti/command3.gif) |
| Aether | ![1 Golden star](docs/gifs/aether/command1.gif) | ![2 Golden stars](docs/gifs/aether/command2.gif) | ![3 Golden stars](docs/gifs/aether/command3.gif) |
| Lumine | ![1 Inteyvat](docs/gifs/lumine/command1.gif) | ![2 Inteyvats](docs/gifs/lumine/command2.gif) | ![3 Inteyvats](docs/gifs/lumine/command3.gif) |
| Raiden Shogun (Ei) | ![1 Electro sigil](docs/gifs/raiden/command1.gif) | ![2 Electro sigils](docs/gifs/raiden/command2.gif) | ![3 Electro sigils](docs/gifs/raiden/command3.gif) |
| Ganyu | ![1 Ice Lotus](docs/gifs/ganyu/command1.gif) | ![2 Ice Lotuses](docs/gifs/ganyu/command2.gif) | ![3 Ice Lotuses](docs/gifs/ganyu/command3.gif) |
| Diluc | ![1 Pyro flame](docs/gifs/diluc/command1.gif) | ![2 Pyro flames](docs/gifs/diluc/command2.gif) | ![3 Pyro flames](docs/gifs/diluc/command3.gif) |
| Paimon | ![1 guiding star](docs/gifs/paimon/command1.gif) | ![2 guiding stars](docs/gifs/paimon/command2.gif) | ![3 guiding stars](docs/gifs/paimon/command3.gif) |
| Klee | ![1 Jumpy Dumpty](docs/gifs/klee/command1.gif) | ![2 Jumpy Dumpties](docs/gifs/klee/command2.gif) | ![3 Jumpy Dumpties](docs/gifs/klee/command3.gif) |

Zhongli raises stone steles, Ayaka summons ice shards, Xiao summons jade spears and Venti calls Anemo Crystalflies. Aether summons golden stars, Lumine summons Inteyvats, Ei summons Electro sigils, Ganyu summons Ice Lotuses, Diluc summons Pyro flames, Paimon summons guiding stars and Klee summons Jumpy Dumpties. Each object represents one running subagent, up to three. Waiting for input, turn end and errors take priority. Once all subagents stop, the companion resumes their working animation if the main session is still running.

Open **Genshin Themes → Companion** and select a count under **Direct subagents** to replay the effect. Previews never start agents. Turning off animation or enabling system reduced motion shows matching stills.

## Use

1. Open **Genshin Themes** at the end of the left sidebar’s panel shortcuts (mountain and star icon). **Back to chat** returns to the conversation. The same settings remain available under **Plugins → Genshin Themes**. Turn **Quest-style workspace sidebar** on or off independently of scenery.
2. Choose a **Region** from the quest list. Under the panorama, choose **Standard 1** (default), **Standard 2**, or the region’s retained scenic variant. If using a custom image or no scenery, click **Show regional artwork** first. The same choices appear under **Wallpaper & glass → Scenery → Regional artwork**. Each region remembers its own selection across light and dark modes. Previously saved scenic choices carry over where available; other regions start on Standard 1.
3. In **Wallpaper & glass**, select the illustration, custom picture or no scenery. Choose **Clear** for a sharp, full-strength picture, **Balanced** for everyday use or **Focus** for dense text. Hold **Alt+Shift+H** to hide the picture temporarily.
4. **Add your picture** accepts PNG/JPEG/WebP up to 32 MiB and 64 megapixels. Files over 2 MiB are optimized locally to a WebP or JPEG copy (up to 3072 pixels on the long side, reducing further if necessary). The original stays unchanged. The resulting image is previewed locally; it is never uploaded. One custom picture is shared across regions. Importing while Harness default is selected activates Liyue as a starting palette. **Delete my picture** removes its browser storage entry and restores the preset.
5. Use **Atmosphere** for coordinated surfaces or **Subtle** for base/sidebar tint only. **Settings → Appearance** still owns light/dark/system. Selects and options explicitly follow that color scheme.
6. Pick **Zhongli**, **Kamisato Ayaka**, **Xiao**, **Venti**, **Aether**, **Lumine**, **Raiden Shogun (Ei)**, **Ganyu**, **Diluc**, **Paimon** or **Klee** under **Companion**. Drag the companion or focus it and use arrows (Shift for larger steps). Click for a break, greetings, **Take a walk** (**Take flight** for Paimon), **Stay here** or hide. Movement pauses while hovered or interacting. Animation must be enabled and OS reduced motion off. Manual position is saved separately under `dsh.teyvat-themes.pet-position.v1` and shared by all companions.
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

The companion floats inside Harness. With walking or flight off, move the pointer away and leave the menu closed for 8 idle seconds to see a tea break, Xiao’s almond tofu, Venti playing the lyre, Aether playing cards, Lumine smelling a flower, Ei eating tricolor dango, Ganyu enjoying Qingxin flowers, Diluc drinking grape juice, Paimon eating a honey roast or Klee hugging Dodoco. Inspired by [Deepy's activity states](https://github.com/Nwflower/dsh-claude-style#deepseek), the companion reacts to session status without reading message bodies. A turn-end gesture indicates that the turn ended, not that the task succeeded. An error gesture indicates a reported failure. No Deepy artwork or code is bundled.

The runtime uses animated WebPs and matching stills from `assets/motions/<id>/`. Character names, lines and action labels are localized in `src/client.js`. The GIFs above are previews, not runtime assets.

## Development

Run `node build.mjs` and `npm test` from the repository root. Include the generated root `client.js` and its local WebP assets in Git. Test a clean checkout **before** rebuilding: `node build.mjs --check` rejects missing or stale output. The optional `python tools/import-standard.py <folder>` importer requires Pillow. Automated checks do not render the UI; verify colors, glass and motion in Harness.

No dependencies or install scripts. The build combines `src/`, `palettes.json`, `assets/backgrounds/` and every `assets/motions/<character>/` folder into the standalone module-loader artifact `client.js`; React comes from Harness. To install elsewhere, use **Plugins → Add plugin → Local directory** and select this directory.

The 16 user-supplied standard images are converted locally with `python tools/import-standard.py <folder>` before rebuilding. Supply `<region>_1` and `<region>_2` as PNG, JPEG or WebP. The importer accepts both `nodkrai` and `nod-krai`, preserves aspect ratios, limits images to 3840 × 2160 without upscaling, and creates a dimmed version for dark mode. The original downloads are not needed at runtime. The standard wallpapers are not covered by the plugin’s MIT license.

For example, regenerate Ayaka’s artwork with `python tools/make-ayaka.py` and her gallery with `python tools/make-gallery.py ayaka`, then rebuild. The artwork tools use Pillow; the application has no Python dependency.

## Attribution

Unofficial fan-inspired software, not affiliated with or endorsed by HoYoverse. Genshin Impact and its region and character names belong to their respective owners. The MIT license covers original contributions, not third-party game IP or the character artwork for Zhongli, Kamisato Ayaka, Xiao, Venti, Aether, Lumine, Raiden Shogun (Ei), Ganyu, Diluc, Paimon and Klee, including derived WebPs, embedded copies and GIFs. Keep this build private unless rights to redistribute the artwork are established. The scenery is interpretive, not a claim to reproduce official environments. Current fan-content policy and public/commercial redistribution rights have not been independently verified. Custom images require your own permission to use.

## Verification limits

Static tests cover eight palettes, 128 text/surface contrast pairs **before scenic compositing**, preserved native action colors, metadata/resources and JavaScript syntax. Non-rendering service tests cover preference normalization, image-format guards, theme layer replacement/reset, storage failures, cross-tab updates and disposal. These are not visual tests. Actual light/dark rendering, custom-file interaction, scenery compositing, narrow widths, keyboard behavior and character appearance remain manual checks.

See `PET-RESEARCH.md` for architecture and future extension research.
