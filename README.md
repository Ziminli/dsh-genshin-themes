# Genshin Themes

English | [简体中文](README.zh-CN.md)

Bring a little of Teyvat into DeepSeek Harness. Choose a regional palette, frame your conversations with a landscape, or keep the colors and leave the wallpaper off. A floating companion can show you when a conversation needs your attention.

**Compatibility:** DeepSeek Harness `^0.3.0-rc.3` · [Changelog](CHANGELOG.md)

[Install](#install) · [Features](#features) · [Usage](#usage) · [Companion gallery](docs/companions.md) · [Credits](#credits)

## Install

**Startup warning:** Do not install v1.1.0 or v1.2.0 directly from GitHub commits, tags or automatic source archives. If Market offers a `github:` target, use npm below instead. The source can lack `client.js`, preventing Harness from starting. If affected, use the crash dialog’s backup and disable option, remove the broken copy in Plugins, then install from npm or the attached release `.tgz`. Re-enable any other plugins disabled during recovery.

Open **Plugins → Add plugin** in DeepSeek Harness and enter:

```text
@lizimin/dsh-genshin-themes
```

For a local install, download the [latest release](https://github.com/Ziminli/dsh-genshin-themes/releases/latest), verify its SHA-256 checksum, extract the archive and select the `package` folder under **Add plugin → Local directory**. Install only one copy.

## Features

### Regional themes

Eight regions, three wallpapers each. **Standard 1** is the default. Each region remembers your choice across light and dark modes. You can also use your own picture.

[![Wallpaper guide: Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, Nod-Krai and Snezhnaya. Columns: Standard 1, Standard 2 and Landscape.](docs/regional-wallpapers.jpg)](docs/regional-wallpapers.jpg)

Some standard wallpapers are works by other artists sourced from websites. [Artwork credits and rights](#credits).

### Wallpaper & glass

Keep the landscape sharp while softening the background behind text. Adjust the wallpaper, left and right sidebars, chat header, input card, settings dialog and conversation text separately. [See the controls](#adjust-the-glass).

### Quest-style sidebar and session list

The sidebar takes its cues from the Genshin Impact quest log. Gold diamonds mark workspaces, and a blue stripe highlights the current session. You can still collapse workspaces, drag sessions and use the usual menus and keyboard shortcuts.

[![Light and dark previews of the Liyue sidebar with sample sessions. “Sketch the harbor at night” is selected in both.](docs/quest-sidebar-en.png)](docs/quest-sidebar-en.png)

Toggle **Quest-style workspace sidebar** in **Genshin Themes** independently of the wallpaper. The previews above use the Liyue palette and sample sessions.

### Floating companions

Choose a companion independently of your region. They react to session status without reading messages. Select a name for individual animations or open the full sheet to compare the poses.

| Preview | Companion | Subagent effect | All poses |
| :---: | --- | --- | --- |
| ![Zhongli](docs/gifs/zhongli/idle.gif) | [Zhongli](docs/companions.md#zhongli) | Stone steles | [Animation sheet](docs/zhongli-gallery.gif) |
| ![Ayaka](docs/gifs/ayaka/idle.gif) | [Kamisato Ayaka](docs/companions.md#ayaka) | Ice shards | [Animation sheet](docs/ayaka-gallery.gif) |
| ![Xiao](docs/gifs/xiao/idle.gif) | [Xiao](docs/companions.md#xiao) | Jade spears | [Animation sheet](docs/xiao-gallery.gif) |
| ![Venti](docs/gifs/venti/idle.gif) | [Venti](docs/companions.md#venti) | Anemo Crystalflies | [Animation sheet](docs/venti-gallery.gif) |
| ![Aether](docs/gifs/aether/idle.gif) | [Aether](docs/companions.md#aether) | Golden stars | [Animation sheet](docs/aether-gallery.gif) |
| ![Lumine](docs/gifs/lumine/idle.gif) | [Lumine](docs/companions.md#lumine) | Inteyvats | [Animation sheet](docs/lumine-gallery.gif) |
| ![Raiden Shogun (Ei)](docs/gifs/raiden/idle.gif) | [Raiden Shogun (Ei)](docs/companions.md#raiden) | Electro sigils | [Animation sheet](docs/raiden-gallery.gif) |
| ![Ganyu](docs/gifs/ganyu/idle.gif) | [Ganyu](docs/companions.md#ganyu) | Ice Lotuses | [Animation sheet](docs/ganyu-gallery.gif) |
| ![Diluc](docs/gifs/diluc/idle.gif) | [Diluc](docs/companions.md#diluc) | Pyro flames | [Animation sheet](docs/diluc-gallery.gif) |
| ![Paimon](docs/gifs/paimon/idle.gif) | [Paimon](docs/companions.md#paimon) | Guiding stars | [Animation sheet](docs/paimon-gallery.gif) |

## Usage

Under **Region**, choose a **Region color** and optionally enable **Match quest list to region color**. Each region remembers five previous colors. Click a swatch to restore it. **Reset this color** keeps the history.

### Choose a scene

1. Open **Genshin Themes** at the bottom of the left sidebar’s shortcuts. The first install keeps the Harness palette and enables the quest sidebar and companion.
2. Choose **Region**, then pick a wallpaper below the panorama. If the choices are hidden, click **Show regional artwork**. Try **Atmosphere** for coordinated surfaces or **Subtle** for a lighter touch. **Settings → Appearance** controls light, dark and system modes.
3. Under **Wallpaper & glass → Scenery**, switch between **Regional artwork**, **My picture** and **No scenery**. Choose **Back to chat** to return. Hold **Alt + Shift + H** to hide the wallpaper temporarily.

### Adjust the glass

Start with **Balanced**. Choose **Clear** for a stronger image or **Focus** for long reading sessions. Focus a slider to preview that surface. The screenshots show custom settings in the Chinese interface, not preset defaults.

[![Presets from left to right: Clear, Balanced, Focus. The wallpaper preview shows visibility at 60% and blur at 0 px.](docs/glass-preview.png)](docs/glass.png)

For a sharp landscape, set **Wallpaper → Blur** to **0 px**. If text blends into the scenery, lower **Conversation text → Transparency** rather than dimming the entire picture. Higher transparency reveals more scenery without fading the lettering.

[![Panel pairs from top to bottom: left and right sidebars, chat header and input card, settings dialog and conversation text. Each has transparency and blur sliders.](docs/glass-panels.png)](docs/glass.png)

**Reset glass** restores the Balanced sliders only. If the wallpaper disappears, check **Show wallpaper** and your system’s reduced transparency or forced colors settings. Some editors and terminals keep opaque backgrounds.

### Interact with a companion

- In **Companion**, select a character. Drag to move, or focus the companion and use the arrow keys. Hold **Shift** for larger steps. Click for a greeting, a break or **Take a walk**. Choose **Stay here** to stop walking.
- Venti calls the wind while working. Click him and choose **Play the lyre** for a silent break, or turn off walking, close the menu and move the pointer away for eight idle seconds.
- Aether maps a route while working. Lumine traces a constellation. Click Aether to **Play cards** or Lumine to **Smell a flower**.
- Ei meditates beneath the Electro eye while working. Click her and choose **Eat tricolor dango** for a break.
- Paimon charts a constellation while working. Choose **Take flight** to let her fly or **Eat a honey roast** for a break.
- Diluc works with a falcon perched on his glove. Click him and choose **Drink grape juice** for a break.
- Ganyu writes in a ledger while working. Click her and choose **Enjoy Qingxin flowers** for a break.
- Select a count under **Direct subagents** to preview the effect without starting agents. One object represents one active subagent; three means three or more. Waiting, turn end and errors take priority. A turn ending does not imply success.
- Turning off **Animation** or enabling system reduced motion stops walking or flying and uses still poses.

### Personal pictures and reset

**Add your picture** accepts PNG, JPEG or WebP up to 32 MiB and 64 megapixels. Files over 2 MiB are compressed locally without changing the original. One picture is shared across regions. Selecting it from **Harness default** starts with Liyue.

Preferences and pictures stay in browser storage and sync across tabs on the same origin. The plugin does not upload pictures. Avoid sensitive images: browser storage is not a private vault. **Reset theme & companion** restores Harness colors and companion defaults but keeps your picture. Use **Delete my picture** to remove it.

## Credits

An unofficial fan project, not affiliated with or endorsed by HoYoverse. Users supplied the standard wallpapers and character portraits. Some standard wallpapers were collected online and created by third parties. Copyright remains with the original creators and rights holders. For attribution corrections or removal requests, [open an issue](https://github.com/Ziminli/dsh-genshin-themes/issues) with the region, wallpaper number and original source if available.

The [MIT license](LICENSE) covers original software contributions, not artwork, character designs, wallpapers or animation assets. Use only pictures you have permission to use.

## Development

Run `node build.mjs` and `npm test` from the repository root. Include the generated root `client.js` and its local WebP assets in Git. Test a clean checkout **before** rebuilding: `node build.mjs --check` rejects missing or stale output. The optional `python tools/import-standard.py <folder>` importer requires Pillow. Automated checks do not render the UI; verify colors, glass and motion in Harness.
