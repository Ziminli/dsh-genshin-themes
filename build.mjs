import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const { name } = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'));
// Keep `client.js` small enough for Git. DSH serves the exported WebPs locally.
async function asset(path) {
  const bytes = await readFile(new URL(`./assets/${path}`, import.meta.url));
  const rev = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
  return `plugins/${name}/assets/${path}?v=${rev}`;
}
const nations = JSON.parse(await readFile(new URL('./palettes.json', import.meta.url), 'utf8'));
const source = await readFile(new URL('./src/client.js', import.meta.url), 'utf8');
const art = {};
const retained = {
  mondstadt: 'classic', liyue: 'painted', inazuma: 'classic', sumeru: 'classic',
  fontaine: 'painted', natlan: 'painted', 'nod-krai': 'classic', snezhnaya: 'painted',
};
for (const nation of nations) {
  art[nation.id] = {};
  for (const style of ['standard1', 'standard2', retained[nation.id]]) {
    const folder = style === 'classic' ? '' : `${style}/`;
    const pair = {};
    for (const scheme of ['light', 'dark']) {
      pair[scheme] = await asset(`backgrounds/${folder}${nation.id}-${scheme}.webp`);
    }
    art[nation.id][style] = pair;
  }
}
// Every companion renders the same fourteen poses into its own folder.
const poses = ['idle','tea','sleep','walk','walk-right','held','wave','working','waiting','done','error','command1','command2','command3'];
const motions = {};
// Keep existing selector order and fail before writing if a pack is missing.
for (const character of ['ayaka', 'zhongli', 'xiao', 'venti', 'aether', 'lumine', 'raiden', 'ganyu', 'diluc', 'paimon', 'klee']) {
  motions[character] = {};
  for (const pose of poses) {
    for (const suffix of ['', '-still']) {
      const key = pose + suffix;
      motions[character][key] = await asset(`motions/${character}/${key}.webp`);
    }
  }
}
const replacements = {
  __GLASS__: await readFile(new URL('./src/glass.js', import.meta.url), 'utf8'),
  __GLASS_CONTROLS__: await readFile(new URL('./src/glass-controls.js', import.meta.url), 'utf8'),
  __FLOATING__: await readFile(new URL('./src/floating.js', import.meta.url), 'utf8'),
  __SIDEBAR__: await readFile(new URL('./src/sidebar.js', import.meta.url), 'utf8'),
  __NATIONS__: JSON.stringify(nations),
  __ART__: JSON.stringify(art),
  __CSS__: JSON.stringify((await readFile(new URL('./src/styles.css', import.meta.url), 'utf8')).replaceAll('\r\n', '\n')),
  __COMPANION__: await readFile(new URL('./src/companion-art.js', import.meta.url), 'utf8'),
  __MOTIONS__: JSON.stringify(motions),
};
let built = source;
for (const [key, value] of Object.entries(replacements)) {
  if (built.split(key).length !== 2) throw new Error(`Expected exactly one ${key} placeholder`);
  built = built.replace(key, () => value);
}
const output = new URL('./client.js', import.meta.url);
built = built.replaceAll('\r\n', '\n');
if (process.argv.includes('--check')) {
  if ((await readFile(output, 'utf8')).replaceAll('\r\n', '\n') !== built) throw Error('Stale client.js: run node build.mjs');
} else await writeFile(output, built);
