import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const json = async file => JSON.parse(await readFile(new URL(file, import.meta.url), 'utf8'));
const manifest = await json('./package.json');
assert.ok(manifest.files.includes('client.js') && manifest.files.includes('assets/**/*.webp'));
assert.equal(manifest.exports['./client'], './client.js');
function asset(path, data) {
  const spec = `${manifest.name}/assets/${path}`;
  assert.equal(createRequire(import.meta.url).resolve(spec), fileURLToPath(new URL(`./assets/${path}`, import.meta.url)));
  return `plugins/${spec}?v=${createHash('sha256').update(data).digest('hex').slice(0,16)}`;
}
const nations = await json('./palettes.json');
const source = await readFile(new URL('./client.js', import.meta.url), 'utf8');
new vm.Script(source);
assert.equal(nations.length, 8);
assert.equal(new Set(nations.map(n => n.id)).size, nations.length);
const lunar = nations.find(n => n.id === 'nod-krai');
assert.ok(lunar);
assert.deepEqual([lunar.en, lunar.zh], ['Nod-Krai', '挪德卡莱']);
const luminance = hex => {
  const channels = hex.slice(1).match(/../g).map(c => parseInt(c, 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
};
const contrast = (a, b) => {
  const values = [luminance(a), luminance(b)].sort((a, b) => b - a);
  return (values[0] + .05) / (values[1] + .05);
};
let checks = 0;
for (const n of nations) {
  for (const key of ['en','zh','subtitleEn','subtitleZh']) assert.ok(n[key]?.trim());
  for (const key of ['brand', 'base', 'sidebar', 'surface', 'nested', 'border']) {
    assert.equal(n[key].length, 2);
    for (const color of n[key]) assert.match(color, /^#[0-9A-F]{6}$/i);
  }
  for (let mode = 0; mode < 2; mode++) {
    for (const surface of ['base', 'sidebar', 'surface', 'nested']) {
      assert.ok(contrast(mode ? '#E8EDF4' : '#242B36', n[surface][mode]) >= 4.5, `${n.id} primary text`);
      assert.ok(contrast(mode ? '#B5C1CD' : '#566372', n[surface][mode]) >= 4.5, `${n.id} secondary text`);
      checks += 2;
    }
  }
}
for (const locale of ['en', 'zh']) {
  const metadata = await json(`./locale/${locale}.json`);
  assert.ok(metadata.meta.title && metadata.meta.description);
}
for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'LICENSE', 'CHANGELOG.md']) await access(new URL(file, import.meta.url));
assert.equal(manifest.name, '@lizimin/dsh-genshin-themes');
assert.ok(source.includes(`id: '${manifest.name}'`));
assert.ok((await readFile(new URL('./cordis.patch.yml', import.meta.url), 'utf8')).includes(`name: '${manifest.name}'`));
assert.equal(manifest.engines.dsh, '>=0.2.0-0');
assert.ok(!source.includes('__NATIONS__'));
assert.ok(!/__ART__|__CSS__|__COMPANION__/.test(source));
assert.ok(!source.includes('__MOTIONS__'));
assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-layout'));
const characters = (await readdir(new URL('./assets/motions/', import.meta.url), { withFileTypes: true })).filter(e => e.isDirectory()).map(e => e.name).sort();
assert.deepEqual(characters, ['aether', 'ayaka', 'diluc', 'ganyu', 'klee', 'lumine', 'paimon', 'raiden', 'venti', 'xiao', 'zhongli']);
const poseMs = { idle:4800, tea:5600, sleep:6000, walk:2000, 'walk-right':2000, held:4800, wave:3600, working:4800, waiting:4800, done:3600, error:6000, command1:2400, command2:2400, command3:2400 };
for (const character of characters) {
  for (const pose of ['idle','tea','sleep','walk','walk-right','held','wave','working','waiting','done','error','command1','command2','command3']) {
    for (const suffix of ['', '-still']) {
      const key = pose + suffix;
      const data = await readFile(new URL(`./assets/motions/${character}/${key}.webp`, import.meta.url));
      assert.equal(data.toString('ascii', 8, 12), 'WEBP');
      assert.equal(data.includes('ANMF'), !suffix, key);
      if (!suffix && (['xiao', 'venti', 'aether', 'lumine', 'raiden', 'ganyu', 'diluc', 'paimon', 'klee'].includes(character) || pose === 'done' || pose.startsWith('command'))) {
        const anim = data.indexOf('ANIM');
        assert.ok(anim > 0);
        assert.equal(data.readUInt16LE(anim + 12), pose.startsWith('command') ? 1 : 0, key);
        let ms = 0;
        for (let i = 12; i + 8 <= data.length;) {
          const length = data.readUInt32LE(i + 4);
          if (data.toString('ascii', i, i + 4) === 'ANMF') ms += data.readUIntLE(i + 20, 3);
          i += 8 + length + length % 2;
        }
        assert.equal(ms, poseMs[pose], `${character}/${key} duration`);
      }
      assert.ok(source.includes(`"${key}":"${asset(`motions/${character}/${key}.webp`,data)}"`), `${character}/${key}`);
    }
  }
}
assert.ok(source.includes('tt-quests'));
assert.ok(!source.includes('document.body'));
assert.ok(!source.includes('fetch('));
assert.ok(source.includes('overrideTokens'));
assert.ok(source.includes('removeEventListener'));
assert.equal(manifest.dsh.client.platform, 'web');
assert.ok(!source.includes("'--dsw-alias-brand-primary':"));
const css = await readFile(new URL('./src/styles.css', import.meta.url), 'utf8');
assert.ok(css.includes('.tt-select option'));
assert.ok(css.includes('prefers-reduced-motion'));
assert.ok(css.includes('pointer-events:none!important'));
assert.ok(source.includes('prefers-reduced-transparency'));
assert.ok(!/__GLASS__|__GLASS_CONTROLS__|tt-scenery/.test(source));
const gallery = await readFile(new URL('./docs/companions.md', import.meta.url), 'utf8');
for (const [file, other] of [['README.md', 'README.zh-CN.md'], ['README.zh-CN.md', 'README.md']]) {
  const readme = await readFile(new URL(file, import.meta.url), 'utf8');
  assert.ok(readme.includes(`](${other})`), file);
  assert.doesNotMatch(readme, /\b(classic|painted)\b/i);
  for (const image of ['regional-wallpapers.jpg', 'glass-preview.png', 'glass-panels.png', 'glass.png']) {
    assert.ok(readme.includes(`](docs/${image})`), image);
    await access(new URL(`docs/${image}`, import.meta.url));
  }
  for (const id of characters) {
    assert.ok(readme.includes(`](docs/companions.md#${id})`), `${file}: ${id}`);
    assert.ok(readme.includes(`](docs/${id}-gallery.gif)`), `${file}: ${id}`);
  }
}
assert.ok(source.includes('非官方原神同人插件。标准壁纸与角色画像由用户提供。'));
for (const character of characters) {
  assert.ok(gallery.includes(`id="${character}"`));
  for (const mood of ['idle','tea','sleep','walk','held','wave','working','waiting','done','error','command1','command2','command3','gallery']) {
    const path = mood === 'gallery' ? `${character}-gallery.gif` : `gifs/${character}/${mood}.gif`;
    assert.ok(gallery.includes(`](${path})`), path);
    const data = await readFile(new URL(`docs/${path}`, import.meta.url));
    assert.equal(data.toString('ascii',0,6), 'GIF89a');
    assert.ok(data.includes('NETSCAPE2.0'));
  }
}
assert.ok(source.includes('colorScheme: value.scheme'));
function wallpaperSize(data, name) {
  assert.equal(data.toString('ascii', 0, 4), 'RIFF', name);
  assert.equal(data.readUInt32LE(4) + 8, data.length, name);
  assert.equal(data.toString('ascii', 8, 12), 'WEBP', name);
  switch (data.toString('ascii', 12, 16)) {
    case 'VP8 ': return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
    case 'VP8L': {
      const bits = data.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
    }
    case 'VP8X':
      assert.equal(data[20] & 2, 0, `${name} must be still`);
      return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
    default: assert.fail(`Unknown WebP header: ${name}`);
  }
}
const classicRegions = new Set(['mondstadt', 'inazuma', 'sumeru', 'nod-krai']);
for (const n of nations) {
  const styles = {};
  for (const style of ['standard1', 'standard2', classicRegions.has(n.id) ? 'classic' : 'painted']) {
    const folder = style === 'classic' ? '' : `${style}/`;
    styles[style] = {};
    let size;
    for (const scheme of ['light','dark']) {
      const name = `${folder}${n.id}-${scheme}.webp`;
      const data = await readFile(new URL(`./assets/backgrounds/${name}`, import.meta.url));
      const [width, height] = wallpaperSize(data, name);
      if (style.startsWith('standard')) {
        assert.ok(width >= 1778 && height >= 1000 && width <= 3840 && height <= 2160, name);
      } else assert.deepEqual([width, height], [3840, 2160], name);
      size ??= [width, height];
      assert.deepEqual([width, height], size, name);
      styles[style][scheme] = asset(`backgrounds/${name}`,data);
    }
  }
  assert.ok(source.includes(`"${n.id}":${JSON.stringify(styles)}`), `${n.id} wallpaper collections`);
}
console.log(`PASS: ${nations.length} palettes, ${nations.length*2} color modes, ${checks} text contrast checks, native brand preserved, syntax, metadata and resource completeness.`);
