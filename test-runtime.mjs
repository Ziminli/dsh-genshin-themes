// Non-rendering unit tests: evaluate pure helpers and service lifecycle only.
// No React/DOM, screenshot, layout or visual simulation.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
let source = await readFile(new URL('./client.js', import.meta.url), 'utf8');
source = source.replace('function tokensFor(state) {', 'globalThis.helpers = { normalize, validImage, motionKey, motionSource, motions, dictionaries, companions, characters }; function tokensFor(state) {');
source = source.replace('function SessionCompanion(', 'Object.assign(globalThis.helpers, { localAgents, sameAgents, steleCount, petActivity }); function SessionCompanion(');
source = source.replace("ctx.slots.inject('plugins.bundle.config'", "ctx.testHooks({ glassPreset, glassCSS, pictureCSS, sourceFor, selectStyle, styleFor, selectScenery, sceneryChoice, normalizeGlass, sessionPhase, reaction, questSidebarCSS, choose, importImage, removeImage, reset, generation: () => imageGeneration, snapshot: () => snapshot }); ctx.slots.inject('plugins.bundle.config'");
const makeRuntime = (seed = {}, blocked = false, codecs = {}) => {
  let plugin, hooks;
  const values = new Map(Object.entries(seed));
  const cleanups = [], entries = [], listeners = new Map(), layers = new Set();
  let activeTokens = null, removed = 0;
  let colorScheme = 'dark', themeChanged;
  const theme = { getTheme: () => ({ active: { colorScheme } }), overrideTokens: (name, tokens) => {
    activeTokens = tokens;
    const layer = {}; layers.clear(); layers.add(layer);
    return () => { if (layers.delete(layer)) { activeTokens = null; removed++; } };
  } };
  const sandbox = { ...codecs, window: {
    __ModuleLoader__: { load: value => { plugin = value.factory(() => ({})); } },
    localStorage: { getItem: key => { if (blocked) throw Error('blocked'); return values.get(key) ?? null; }, setItem: (key, value) => { if (blocked) throw Error('blocked'); values.set(key, value); }, removeItem: key => { if (blocked) throw Error('blocked'); values.delete(key); } },
    addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: (name, fn) => { if (listeners.get(name) === fn) listeners.delete(name); },
  } };
  vm.runInNewContext(source, sandbox);
  plugin.apply({ theme, effect: fn => { const cleanup = fn(); if (cleanup) cleanups.push(cleanup); }, on: (event, fn) => { if (event === 'theme/change') themeChanged = fn; }, locale: { register: () => () => {}, bind: () => key => key }, testHooks: value => { hooks = value; }, slots: { inject: (name, fn) => { const cleanup = fn(); if (cleanup) cleanups.push(cleanup); }, register: (config, component) => { entries.push({ config, component }); return () => {}; } } });
  hooks.changeScheme = scheme => { colorScheme = scheme; themeChanged(); };
  return { hooks, entries, values, listeners, blockStorage: () => { blocked = true; }, helpers: sandbox.helpers, tokens: () => activeTokens, removed: () => removed, dispose: () => { for (const cleanup of cleanups.reverse()) cleanup(); } };
};
const KEY = 'dsh.teyvat-themes.view.v1', IMAGE = 'dsh.teyvat-themes.image.v1';
const lunar = makeRuntime({[KEY]: JSON.stringify({nation:'nod-krai', background:'preset', glass:{main:{blur:7}}})});
const lunarScene = () => lunar.hooks.sourceFor(lunar.hooks.snapshot().state);
assert.equal(lunar.hooks.snapshot().state.nation, 'nod-krai');
assert.equal(lunar.tokens()['--dsw-alias-bg-base'].dark, '#10142A');
assert.equal(lunar.tokens()['--dsw-alias-bg-base'].light, '#F5F6FE');
const wallpapers = new Set();
const painted = new Set(['liyue', 'fontaine', 'natlan', 'snezhnaya']);
for (const {id} of JSON.parse(await readFile(new URL('./palettes.json', import.meta.url), 'utf8'))) {
  lunar.hooks.choose({...lunar.hooks.snapshot().state, nation:id});
  assert.equal(lunar.hooks.styleFor(lunar.hooks.snapshot().state), 'standard1');
  for (const style of ['standard1', 'standard2', painted.has(id) ? 'painted' : 'classic']) {
    lunar.hooks.selectStyle(style);
    assert.equal(lunar.hooks.styleFor(lunar.hooks.snapshot().state), style);
    const stored = lunar.values.get(KEY);
    const midnight = lunarScene();
    assert.match(midnight, /^data:image\/webp;base64,/);
    lunar.hooks.changeScheme('light');
    assert.match(lunarScene(), /^data:image\/webp;base64,/);
    wallpapers.add(midnight).add(lunarScene());
    lunar.hooks.changeScheme('dark');
    assert.ok(lunarScene() === midnight);
    assert.equal(lunar.hooks.snapshot().state.glass.main.blur, 7);
    assert.equal(lunar.values.get(KEY), stored);
  }
  const savedScene = lunarScene();
  lunar.hooks.selectStyle(painted.has(id) ? 'classic' : 'painted');
  assert.ok(lunarScene() === savedScene);
}
assert.equal(wallpapers.size, 48);
lunar.hooks.selectStyle('standard1');
assert.equal(Object.keys(lunar.hooks.snapshot().state.scenes).length, 7);
lunar.hooks.selectStyle('standard2');
const restoredStyles = makeRuntime({[KEY]:lunar.values.get(KEY)});
const restored = restoredStyles.hooks;
assert.ok(restored.sourceFor(restored.snapshot().state) === lunarScene());
assert.deepEqual({...restored.snapshot().state.scenes}, {...lunar.hooks.snapshot().state.scenes});
restored.reset();
assert.deepEqual({...restored.snapshot().state.scenes}, {});
restoredStyles.dispose();
lunar.hooks.selectScenery('none');
assert.equal(lunarScene(), '');
lunar.dispose();
console.log('PASS: 24 wallpapers, 48 distinct variants, independent choices, reload, reset, automatic modes and preserved glass settings.');
const app = makeRuntime();
const { glassPreset, glassCSS, normalizeGlass, sessionPhase, reaction, questSidebarCSS } = app.hooks;
const { normalize } = app.helpers;
assert.deepEqual({...normalize({ paintedRegions: ['liyue','liyue','mondstadt','off','unknown'] }).scenes}, {liyue:'painted'});
assert.deepEqual({...normalize({ paintedRegions: 'liyue' }).scenes}, {});
assert.deepEqual({...normalize({ scenes: {liyue:'classic', natlan:'toString', sumeru:['classic'], off:'painted', inazuma:'standard2'} }).scenes}, {inazuma:'standard2'});
const zones = ['main', 'left', 'right', 'header', 'composer', 'settings', 'messages'];
for (const name of ['clear', 'balanced', 'focus']) {
  const glass = glassPreset(name);
  assert.deepEqual(Object.keys(glass), zones);
  assert.deepEqual(normalizeGlass({glass}), glass);
  const rules = glassCSS(glass);
  for (const hook of ['data-shell-overlay','data-sidebar-right-open','data-dockkit-pane','data-files-navigator','data-session-panel','data-composer-card','data-conversation-header-leading','data-chat-flow','data-shortcut-modal','prefers-reduced-transparency','forced-colors']) assert.ok(rules.includes(hook), hook);
  assert.doesNotMatch(rules, /undefined|NaN|--tt-picture|background-image:/);
  const layers = rules.split('}').filter(rule => rule.includes('opacity:'));
  assert.equal(layers.length, 3);
  assert.ok(layers[0].includes(name === 'focus' ? 'filter: blur(5px);' : 'filter: none;'), name);
  for (const [i,rule] of layers.entries()) {
    assert.match(rule, /::(?:before|after)\s*\{/);
    assert.match(rule, /pointer-events: none/);
    assert.ok(rule.includes(`opacity: ${glass[zones[i]].transparency / 100};`));
  }
  for (const key of zones) {
    for (const field of ['transparency','blur']) {
      const changed = glassPreset(name);
      changed[key][field] = field === 'blur' ? 47 : 4;
      assert.notEqual(glassCSS(changed), rules, `${name} ${key} ${field}`);
    }
  }
}
for (let strength = 0; strength <= 100; strength++) {
  const raw = Object.fromEntries(zones.map(name => [name, {transparency:strength, blur:strength}]));
  const settings = normalizeGlass({glass: raw});
  for (const key of zones) {
    assert.equal(settings[key].transparency, strength);
    assert.equal(settings[key].blur, Math.min(60, strength));
  }
}
assert.deepEqual(normalizeGlass({strength:10}), glassPreset('balanced'));
const migrated = normalizeGlass({glass:{side:{transparency:15,blur:25}}});
assert.deepEqual(migrated.left, migrated.right);
assert.equal(migrated.left.transparency, 15);
migrated.left.blur = 0;
assert.equal(migrated.right.blur, 25);
const partial = normalizeGlass({glass:{side:{transparency:12,blur:18},right:{transparency:105},left:{blur:72}}});
assert.deepEqual([partial.left.transparency,partial.left.blur,partial.right.transparency,partial.right.blur],[12,60,100,18]);
assert.match(glassCSS(partial), /--tt-row-fill: 88%/);
partial.left.transparency = 100;
assert.match(glassCSS(partial), /--tt-row-fill: 0%/);
for (const mode of ['light','dark']) assert.equal(questSidebarCSS(mode).split('var(--tt-row-fill, 100%)').length,3);
const { motionKey, motions, dictionaries, characters, companions } = app.helpers;
for (const character of Object.keys(motions)) {
  for (const mood of ['idle','tea','sleep','walk','held','wave','working','waiting','done','error','command1','command2','command3']) {
    for (const right of [false,true]) for (const animate of [false,true]) {
      const key = motionKey(character,mood,animate,right);
      assert.ok(motions[character][key], `${character}/${key}`);
      assert.equal(key.endsWith('-still'), !animate);
      assert.equal(key.includes('-right'), right && mood === 'walk');
    }
  }
}
assert.deepEqual(Object.keys(dictionaries.en).sort(), Object.keys(dictionaries.zh).sort());
assert.deepEqual([...characters], ['ayaka', 'zhongli', 'xiao']);
assert.deepEqual(Object.keys(motions).sort(), [...characters].sort());
assert.deepEqual(Object.keys(companions).sort(), [...characters].sort());
assert.match(companions.xiao.en.tea, /almond tofu/i);
assert.match(companions.xiao.zh.tea, /杏仁豆腐/);
assert.match(companions.xiao.en.commandHint, /jade spear/);
assert.match(companions.xiao.zh.commandHint, /玉枪/);
for (const key of ['poseIdle','poseTea','poseSleep','poseWave','poseWorking','poseWaiting','poseDone','poseError']) {
  for (const locale of ['en','zh']) assert.ok(companions.xiao[locale][key], `${locale}.xiao.${key}`);
}
for (const id of characters) {
  assert.deepEqual(Object.keys(companions[id].en).sort(), Object.keys(companions[id].zh).sort(), id);
  for (const key of ['name', 'showPet', 'tap', 'petHint', 'idleLine', 'teaLine', 'waveLine', 'restHint', 'stele1', 'stele2', 'stele3', 'commandHint']) {
    assert.ok(companions[id].en[key] && companions[id].zh[key], `${id}.${key}`);
  }
  assert.equal(normalize({ companion: id }).companion, id);
}
assert.equal(normalize({ companion: 'nope' }).companion, 'zhongli');
assert.equal(normalize({}).companion, 'zhongli');
const petPrefs = makeRuntime({ [KEY]: JSON.stringify({ companion: 'xiao', walk: true, motion: false }) });
assert.equal(petPrefs.hooks.snapshot().state.companion, 'xiao');
for (const companion of ['ayaka','zhongli','xiao']) {
  petPrefs.hooks.choose({ ...petPrefs.hooks.snapshot().state, companion });
  const saved = JSON.parse(petPrefs.values.get(KEY));
  assert.equal(saved.companion, companion);
  assert.equal(saved.walk, true);
  assert.equal(saved.motion, false);
}
petPrefs.dispose();
assert.deepEqual(normalizeGlass({glass:{main:{blur:NaN},side:{transparency:'80'},unknown:{}}}), glassPreset('balanced'));
assert.equal(normalizeGlass({glass:{composer:{blur:-1}}}).composer.blur,0);
assert.match(questSidebarCSS('light'), /#fff3d9/);
assert.match(questSidebarCSS('dark'), /#161d2c/);
for (const scheme of ['light','dark']) assert.ok(questSidebarCSS(scheme).includes('var(--dsw-specific-sidebar-fill)'));
assert.equal(sessionPhase(undefined), 'unknown');
assert.equal(sessionPhase({running:true, pendingInteraction:{}}), 'waiting');
assert.equal(sessionPhase({running:true}), 'working');
assert.equal(sessionPhase({running:false, completionFailed:true}), 'error');
assert.equal(sessionPhase({running:false}), 'idle');
const previous = {id: 'a', phase:'working'};
assert.equal(reaction(previous, 'a', 'idle'), 'done');
assert.equal(reaction(previous, 'a', 'error'), 'error');
assert.equal(reaction(previous, 'b', 'idle'), null);
assert.equal(reaction(previous, 'a', 'unknown'), null);
assert.equal(reaction(previous, 'a', 'waiting'), null);
const { motionSource, localAgents, sameAgents, steleCount, petActivity } = app.helpers;
for (const character of Object.keys(motions)) for (const name of ['done','command1','command2','command3']) {
  const src = motionSource(character, name);
  assert.notEqual(src === motionSource(character, name), true);
  assert.equal(src.replace(/;play=\d+;/, ';'), motions[character][name]);
  assert.equal(motionSource(character, name + '-still'), motions[character][name + '-still']);
  assert.ok(dictionaries.zh[name + 'Line'] && dictionaries.en[name + 'Line']);
}
const catalog = (...entries) => ({ values: { subagentCatalog: entries.map(e => typeof e === 'string' ? {id:e} : e) } });
const sessions = { byId: { b: { running: true }, d: {formatStatus:'migration-required'} }, projectionsBySession: {
  a: catalog('b','c','d',{id:'x',mode:'external'}), b: catalog('a','c','e'), c: catalog('e'),
  d: catalog('skipped'), x: catalog('unrelated'), other: catalog('unrelated')
} };
const agents = localAgents(sessions, 'a');
assert.deepEqual(Array.from(agents, a => a.id), ['b','c','d','e']);
assert.ok(sameAgents(agents,localAgents(sessions, 'a')));
assert.ok(!sameAgents(agents,localAgents({...sessions,byId:{}}, 'a')));
assert.equal(localAgents(sessions, undefined).length, 0);
assert.equal(localAgents({}, 'a').length, 0);
assert.equal(steleCount(agents, new Map()),1);
const table = new Map([['b',{running:false}],['x',{running:true}],['unrelated',{running:true}]]);
for (const [id,expected] of [[null,0],['e',1],['c',2],['b',3],['d',3]]) {
  if (id) table.set(id,{running:true});
  const count = steleCount(agents, table);
  assert.equal(count, expected);
  assert.equal(petActivity('a','working',count,null), expected ? 'command'+expected : 'working');
  assert.equal(petActivity('a','waiting',count,null), 'waiting');
}
assert.equal(steleCount(localAgents(sessions,'other'),table),1);
assert.equal(petActivity(undefined,'unknown',3,null),'idle');
assert.equal(petActivity('a','idle',2,{id:'other',phase:'idle',name:'done'}),'command2');
assert.equal(petActivity('a','idle',2,{id:'a',phase:'idle',name:'done'}),'done');
assert.equal(petActivity('a','error',2,{id:'a',phase:'error',name:'error'}),'error');
assert.equal(reaction(previous,'a','working'),null);
console.log('PASS: seven glass zones, presets, migration, sidebar styles, bilingual keys, three companions with matching en/zh keys, 156 pose variants, replay, nested subagent counts, status priority and session isolation.');
assert.deepEqual(app.entries.map(e => e.config.name), ['plugins.bundle.config', 'shell.overlay','main','sidebar.panellist']);
assert.equal(app.entries[2].config.key,app.entries[3].config.id);
assert.equal(app.entries[3].config.order, Number.MAX_SAFE_INTEGER);
assert.equal(app.tokens(), null);
assert.equal(app.hooks.snapshot().scheme, 'dark');
assert.equal(app.hooks.snapshot().state.pet, true);
assert.equal(app.helpers.normalize({ nation: 'bad', strength: 100 }).nation, 'off');
assert.equal(app.helpers.normalize({ strength: 110 }).glass.main.transparency, 100);
assert.equal(app.helpers.normalize({ strength: 65 }).glass.main.transparency, 65);
assert.equal(app.helpers.normalize({ walk: true, quests: false }).walk, true);
assert.equal(app.helpers.normalize({ quests: false }).quests, false);
assert.equal(app.helpers.normalize({ strength: -2 }).glass.main.transparency, 0);
assert.equal(app.helpers.normalize({ intensity: 'accent' }).intensity, 'subtle');
assert.equal(app.helpers.validImage('data:image/svg+xml;base64,AAAA'), false);
assert.equal(app.helpers.validImage('https://example.com/image.png'), false);
assert.equal(app.helpers.validImage('data:image/png;base64,AAAA'), true);
app.hooks.choose({ nation: 'liyue', intensity: 'ambient', strength: 12 });
assert.ok(app.tokens()['--dsw-alias-bg-base']);
assert.equal(app.tokens()['--dsw-alias-brand-primary'], undefined);
assert.equal(app.hooks.snapshot().status, 'saved');
assert.equal(JSON.parse(app.values.get(KEY)).glass.main.transparency, 12);
const initialTokens = app.tokens();
app.hooks.choose({...app.hooks.snapshot().state, glass:glassPreset('clear')});
assert.equal(app.tokens(), initialTokens);
assert.equal(JSON.parse(app.values.get(KEY)).glass.left.transparency, 60);
assert.equal(JSON.parse(app.values.get(KEY)).glass.right.transparency, 52);
const custom = glassPreset('clear');
custom.left.transparency = 0;
custom.right.transparency = 100;
app.hooks.choose({...app.hooks.snapshot().state, glass:custom});
const reload = makeRuntime({[KEY]:app.values.get(KEY)});
assert.equal(reload.hooks.snapshot().state.glass.main.transparency, 100);
assert.equal(reload.hooks.snapshot().state.glass.left.transparency, 0);
assert.equal(reload.hooks.snapshot().state.glass.right.transparency, 100);
reload.dispose();
app.hooks.choose({ nation: 'mondstadt', intensity: 'subtle' });
assert.equal(Object.keys(app.tokens()).length, 2);
app.values.set(KEY, JSON.stringify({ nation: 'inazuma', pet: false }));
app.listeners.get('storage')({ key: KEY });
assert.equal(app.hooks.snapshot().state.nation, 'inazuma');
assert.equal(app.hooks.snapshot().state.pet, false);
app.values.set(IMAGE, 'data:image/png;base64,AAAA');
app.listeners.get('storage')({ key: IMAGE });
assert.ok(app.hooks.snapshot().image);
app.hooks.removeImage();
assert.equal(app.hooks.snapshot().image, '');
assert.equal(app.values.has(IMAGE), false);
assert.equal(app.hooks.snapshot().state.background, 'preset');
const beforeReset = app.hooks.generation();
app.hooks.reset();
assert.ok(app.hooks.generation() > beforeReset, 'reset invalidates pending image work');
assert.equal(app.hooks.snapshot().state.nation, 'off');
assert.equal(app.hooks.snapshot().imageStatus, '');
app.hooks.choose({ nation: 'off' });
assert.equal(app.tokens(), null);
app.hooks.choose({ nation: 'natlan' });
app.dispose();
assert.equal(app.tokens(), null);
assert.equal(app.listeners.size, 0);
assert.ok(app.removed() >= 2);
const restricted = makeRuntime({}, true);
restricted.hooks.choose({ nation: 'sumeru' });
assert.equal(restricted.hooks.snapshot().status, 'unsaved');
assert.ok(restricted.tokens());
restricted.dispose();
const corrupt = makeRuntime({ [KEY]: '{invalid', [IMAGE]: 'data:image/svg+xml;base64,AAAA' });
assert.equal(corrupt.hooks.snapshot().state.nation, 'off');
assert.equal(corrupt.hooks.snapshot().image, '');
corrupt.dispose();
const deletion = makeRuntime({ [IMAGE]: 'data:image/png;base64,AAAA' });
deletion.blockStorage();
deletion.hooks.removeImage();
assert.equal(deletion.hooks.snapshot().imageStatus, 'imageDeleteFailed');
assert.equal(deletion.hooks.snapshot().image, '');
assert.ok(deletion.values.has(IMAGE), 'failed durable deletion must be disclosed');
deletion.dispose();
// Codec doubles exercise branching and cancellation without allocating pixels.
const MiB = 1024 * 1024;
// A full-sized stored photo must bypass CSS variable substitution even on reload.
const full = 'data:image/jpeg;base64,' + Buffer.alloc(2 * MiB, 0xf1).toString('base64');
const saved = makeRuntime({[KEY]: JSON.stringify({nation:'inazuma',background:'custom'}), [IMAGE]:full});
const scene = saved.hooks;
const current = () => scene.snapshot().state;
assert.ok(scene.sourceFor(current()) === full);
const picture = scene.pictureCSS(scene.sourceFor(current()));
assert.ok(picture.includes(`background-image: url("${full}");`));
assert.ok(!picture.includes('var(') && picture.indexOf(full) === picture.lastIndexOf(full));
for (const selector of ['[data-shell-overlay]', '[data-rightbar-col]', '[data-dockkit-pane]', '[data-dockkit-empty]']) assert.ok(picture.includes(selector));
scene.choose({...current(), nation:'off'});
assert.equal(scene.sceneryChoice(current()), 'none');
assert.equal(scene.sourceFor(current()), '');
scene.selectScenery('custom');
assert.equal(current().nation, 'liyue');
assert.ok(scene.sourceFor(current()) === full);
scene.selectScenery('none');
scene.removeImage();
assert.equal(scene.sourceFor(current()), '');
assert.equal(current().background, 'none');
scene.selectScenery('preset');
assert.match(scene.sourceFor(current()), /^data:image\/webp;base64,/);
saved.dispose();
console.log('PASS: final sidebar position, 2 MiB photo reload, direct image CSS, reactivation after Harness default, deletion while hidden.');
const small = { type: 'image/png', size: 2 * MiB };
const large = { type: 'image/jpeg', size: 32 * MiB };
const reads = [], attempts = [];
let closed = 0, encoder = type => ({ type, size: 2 * MiB });
const images = makeRuntime({}, false, {
  createImageBitmap: async file => ({ width: file.width ?? 8000, height: 8000, close() { closed++; } }),
  document: { createElement: () => ({
    getContext: () => ({ drawImage() {} }),
    toBlob(done, type) { attempts.push([type, this.width]); done(encoder(type)); },
  }) },
  FileReader: class {
    readAsDataURL(blob) { reads.push(blob); this.result = `data:${blob.type};base64,AAAA`; this.onload(); }
  },
});
const upload = images.hooks.importImage;
await upload(small);
assert.equal(reads[0], small);
assert.equal(attempts.length, 0);
assert.equal(images.hooks.snapshot().imageStatus, 'imageSaved');
for (const file of [{ ...large, size: 0 }, { ...large, size: large.size + 1 }, { ...small, type: 'image/svg+xml' }, { ...small, width: 8001 }]) {
  await upload(file);
  assert.equal(images.hooks.snapshot().imageStatus, 'imageFailed');
  assert.equal(images.values.get(IMAGE), 'data:image/png;base64,AAAA');
}
assert.equal(closed, 2);
await upload(large);
assert.deepEqual(attempts, [['image/webp', 3072]]);
assert.equal(images.hooks.snapshot().imageStatus, 'imageOptimized');
assert.equal(images.values.get(IMAGE), 'data:image/webp;base64,AAAA');
encoder = type => type === 'image/webp' ? small : { type, size: attempts.length === 3 ? 3 * MiB : MiB };
await upload({ ...large, type: 'image/webp' });
assert.deepEqual(attempts.slice(1), [['image/webp', 3072], ['image/jpeg', 3072], ['image/webp', 2304], ['image/jpeg', 2304]]);
assert.equal(images.values.get(IMAGE), 'data:image/jpeg;base64,AAAA');
encoder = () => null;
await upload(large);
assert.equal(images.hooks.snapshot().imageStatus, 'imageFailed');
assert.equal(images.values.get(IMAGE), 'data:image/jpeg;base64,AAAA');
encoder = () => { images.hooks.removeImage(); return { type: 'image/webp', size: MiB }; };
await upload(large);
assert.equal(images.values.has(IMAGE), false);
const cancelled = upload(large);
images.hooks.selectScenery('none');
await cancelled;
assert.equal(images.hooks.snapshot().state.background, 'none');
assert.equal(images.hooks.snapshot().imageStatus, '');
assert.equal(images.values.has(IMAGE), false);
const pending = upload(small);
images.dispose();
await pending;
assert.equal(reads.length, 3);
assert.equal(closed, 8);
assert.equal(images.values.has(IMAGE), false);
console.log('PASS: pure preference/image guards, service registration, token replacement/reset, storage errors/cross-tab sync, listener/layer disposal. No UI rendering performed.');
