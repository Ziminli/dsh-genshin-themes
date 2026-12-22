window.__ModuleLoader__.load({
  id: '@lizimin/dsh-genshin-themes',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NATIONS = __NATIONS__;
    const ART = __ART__;
    const css = __CSS__;
    __COMPANION__
    const NS = 'teyvat-themes';
    const SOURCE = '@lizimin/dsh-genshin-themes';
    const KEY = 'dsh.teyvat-themes.view.v1';
    const IMAGE_KEY = 'dsh.teyvat-themes.image.v1';
    __GLASS__
    const defaults = normalize(null);
    const dictionaries = {
      en: {
        glassTitle: 'Wallpaper & glass', glassMain: 'Wallpaper', glassLeft: 'Left sidebar', glassRight: 'Right sidebar', glassHeader: 'Chat header & tabs', glassComposer: 'Input card', glassSettings: 'Settings dialog', glassMessages: 'Conversation text',
        glassVisibility: 'Visibility', glassTransparency: 'Transparency', glassBlur: 'Blur', glassClear: 'Clear', glassBalanced: 'Balanced', glassFocus: 'Focus', glassReset: 'Reset glass',
        glassPreview: 'Preview', glassRestricted: 'Your system hides wallpaper while reduced transparency or forced colors are enabled.',
        glassHint: 'Each sidebar has its own transparency and blur. Higher transparency reveals more wallpaper. Hold Alt + Shift + H to hide it.',
        glassOff: 'Choose a region and enable scenery to see these adjustments.', glassWarning: 'If text is hard to read, try Focus or lower the panel transparency.',
        paused: 'Walking is paused. Enable animation to resume.',
        back: 'Back to chat', previewMotion: 'Preview a reaction', enableScene: 'Show regional artwork',
        poseCommand: 'Direct subagents',
        command1Line: 'Directing one subagent.', command2Line: 'Directing two subagents.', command3Line: 'Directing three or more subagents.',
        poseIdle: 'Idle', poseTea: 'Tea break', poseSleep: 'Sleeping', poseWalk: 'Walking', poseHeld: 'Dragging', poseWave: 'Greeting', poseWorking: 'Working', poseWaiting: 'Awaiting input', poseDone: 'Turn ended', poseError: 'Error',
        reduced: 'Your system’s reduced-motion setting pauses animation and walking. You can still preview each pose.',
        walk: 'Take a walk', stay: 'Stay here', quests: 'Quest-style workspace sidebar',
        workingLine: 'Work is underway.', waitingLine: 'Your input is needed.', doneLine: 'The turn has ended.', errorLine: 'Something went wrong. Check the conversation.',
        title: 'Genshin Themes', nation: 'Region', off: 'Harness default', ambient: 'Atmosphere', subtle: 'Subtle', intensity: 'Palette',
        hint: 'Choose a region for its landscape and colors. Harness Settings controls light, dark and system appearance. Choices and images stay in this browser.',
        restore: 'Reset theme & companion', saved: 'Settings saved in this browser', unsaved: 'Settings applied for this page only. Browser storage is unavailable.', failed: 'Could not apply this theme. Try another region or reset.', compact: 'Teyvat',
        unofficial: 'Unofficial fan plugin. Standard wallpapers and character portraits are user-supplied.',
        scenery: 'Scenery', preset: 'Regional artwork', custom: 'My picture', none: 'No scenery',
        sceneStyle: 'Regional wallpapers', standard1: 'Standard 1', standard2: 'Standard 2', classic: 'Landscape', painted: 'Landscape',
        upload: 'Add your picture', imageHint: 'PNG, JPEG or WebP · up to 32 MiB and 64 megapixels. Files over 2 MiB are compressed locally, never uploaded. One picture shared across regions. Use only images you have permission to use.',
        imageOptimizing: 'Optimizing picture locally…', imageOptimized: 'Compressed copy saved locally. Original file unchanged.',
        remove: 'Delete my picture', imageFailed: 'Picture not saved. Try a smaller or different PNG, JPEG or WebP (max 32 MiB and 64 megapixels).', imageUnsaved: 'Picture applied for this page only; browser storage is full or unavailable.', imageDeleteFailed: 'Picture hidden for this page, but browser storage could not be cleared. The stored picture may return after reload; clear this site’s storage to remove it.',
        imageSaved: 'Picture saved locally', imageRemoved: 'Picture removed', imageLoading: 'Reading picture…', imageMissing: 'Add a picture to use it as your wallpaper.',
        hiddenPicture: 'Wallpaper visibility is 0%. Raise it to show your picture in chat.', showPicture: 'Show wallpaper',
        settings: 'Scenery & companion', pet: 'Companion', motion: 'Animation', tea: 'Offer tea', greet: 'Say hello', hide: 'Hide',
      },
      zh: {
        glassTitle: '壁纸与磨砂效果', glassMain: '主背景', glassLeft: '左侧栏', glassRight: '右侧栏', glassHeader: '对话顶栏与选项卡', glassComposer: '输入框与控件', glassSettings: '设置对话框', glassMessages: '对话文本区',
        glassVisibility: '可见度', glassTransparency: '透明度', glassBlur: '模糊度', glassClear: '通透', glassBalanced: '均衡', glassFocus: '专注', glassReset: '重置磨砂效果',
        glassPreview: '效果预览', glassRestricted: '系统已开启减少透明度或强制颜色，壁纸暂时隐藏。',
        glassHint: '左右侧栏可独立调节，透明度越高，壁纸越明显。按住 Alt + Shift + H 暂时隐藏壁纸。',
        glassOff: '请先选择地区并开启风景，再查看调整效果。', glassWarning: '如文字不清晰，请选择「专注」或调低面板透明度。',
        paused: '散步已暂停。开启动画后恢复。',
        back: '返回对话', previewMotion: '预览动作', enableScene: '启用地区插画',
        poseCommand: '指挥子代理',
        command1Line: '正在指挥一名子代理。', command2Line: '正在指挥两名子代理。', command3Line: '正在指挥三名或更多子代理。',
        poseIdle: '静候', poseTea: '品茶', poseSleep: '小憩', poseWalk: '散步', poseHeld: '拖动', poseWave: '致意', poseWorking: '工作中', poseWaiting: '等待确认', poseDone: '本轮结束', poseError: '出错',
        reduced: '系统已启用减少动态效果，动画和散步已暂停，仍可预览各个姿势。',
        walk: '散步', stay: '原地休息', quests: '任务式工作区侧栏',
        workingLine: '正在处理。', waitingLine: '有事待你确认。', doneLine: '本轮已结束。', errorLine: '出了点状况，请查看对话。',
        title: '原神主题', nation: '地区', off: 'Harness 默认', ambient: '地区氛围', subtle: '轻盈底色', intensity: '配色',
        hint: '选择地区，启用对应风景插画与配色。明亮、深色与跟随系统仍由 Harness 设置控制；选择和图片只保存在当前浏览器。',
        restore: '重置主题与陪伴', saved: '设置已保存在当前浏览器', unsaved: '设置仅在当前页面应用；浏览器存储不可用。', failed: '无法应用此主题，请尝试其他地区或重置。', compact: '提瓦特',
        unofficial: '非官方原神同人插件。标准壁纸与角色画像由用户提供。',
        scenery: '风景', preset: '地区插画', custom: '我的图片', none: '不显示风景',
        sceneStyle: '地区壁纸', standard1: '标准 1', standard2: '标准 2', classic: '风景画', painted: '风景画',
        upload: '添加自己的图片', imageHint: 'PNG、JPEG 或 WebP · 最大 32 MiB、6400 万像素。超过 2 MiB 自动在本地压缩，绝不上传。各地区共用一张图片；请仅使用你有权使用的图片。',
        imageOptimizing: '正在本地优化图片…', imageOptimized: '压缩副本已在本地保存，原文件未改动。',
        remove: '删除我的图片', imageFailed: '图片未保存。请换一张或缩小后重试（PNG、JPEG 或 WebP，最大 32 MiB、6400 万像素）。', imageUnsaved: '图片仅在当前页面应用；浏览器存储已满或不可用。', imageDeleteFailed: '图片已在当前页面隐藏，但无法清除浏览器存储。刷新后原图片可能恢复；请清除此站点的存储以彻底删除。',
        imageSaved: '图片已在本地保存', imageRemoved: '图片已删除', imageLoading: '正在读取图片…', imageMissing: '请先添加图片，再将其用作壁纸。',
        hiddenPicture: '主背景可见度为 0%，调高后即可在对话中看到壁纸。', showPicture: '显示壁纸',
        settings: '风景与陪伴', pet: '同伴', motion: '开启动画', tea: '请喝茶', greet: '打个招呼', hide: '隐藏',
      },
    };
    // Each companion has its own locale namespace (NS.<id>) so its name,
    // lines and effect labels stay together; the shared poses stay generic.
    const companions = {
      zhongli: {
        en: { name: 'Zhongli', showPet: 'Show Zhongli', tap: 'Greet Zhongli',
          petHint: 'Zhongli · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'A moment of quiet, before the next journey.', teaLine: 'A fine cup of tea. Take a little rest.', waveLine: 'May your work proceed steadily.',
          restHint: 'Turn off walking and leave Zhongli idle for 8 seconds to see him sip tea. He reacts to session status, not message content.',
          stele1: '1 stele', stele2: '2 steles', stele3: '3 steles', commandHint: 'One stele per running subagent, up to three.' },
        zh: { name: '钟离', showPet: '显示钟离', tap: '向钟离打招呼',
          petHint: '钟离 · 拖动或按方向键移动，点击互动。',
          idleLine: '旅途之间，也可静坐片刻。', teaLine: '一盏清茶。不妨稍作休息。', waveLine: '愿今日诸事，稳步而行。',
          restHint: '关闭散步后让钟离静候 8 秒，即可看到他品茶。他只响应会话状态，不读取消息内容。',
          stele1: '一座岩脊', stele2: '两座岩脊', stele3: '三座岩脊', commandHint: '每名运行中的子代理对应一座岩脊，最多三座。' },
      },
      ayaka: {
        en: { name: 'Kamisato Ayaka', showPet: 'Show Ayaka', tap: 'Greet Ayaka',
          petHint: 'Ayaka · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'The snow falls softly. Let us rest a moment together.', teaLine: 'A warm cup for a cold day. Please, take your time.', waveLine: 'May your path be as clear as new-fallen snow.',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Ayaka will sip tea. She reacts to session status, not message content.',
          stele1: '1 ice shard', stele2: '2 ice shards', stele3: '3 ice shards', commandHint: 'One ice shard per running subagent, up to three.' },
        zh: { name: '神里绫华', showPet: '显示绫华', tap: '向绫华打招呼',
          petHint: '绫华 · 拖动或按方向键移动，点击互动。',
          idleLine: '雪落无声，此刻静好。稍作歇息吧。', teaLine: '天寒，请用一盏热茶。', waveLine: '愿你的前路，如雪后初晴般明朗。',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，绫华会举杯品茶。她只响应会话状态，不读取消息内容。',
          stele1: '一根冰晶', stele2: '两根冰晶', stele3: '三根冰晶', commandHint: '每名运行中的子代理对应一根冰晶，最多三根。' },
      },
      xiao: {
        en: { name: 'Xiao', showPet: 'Show Xiao', tap: 'Greet Xiao',
          petHint: 'Xiao · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'Rest. I’ll keep watch.', teaLine: 'Almond tofu… It tastes like a dream.', waveLine: 'I’m here.',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Xiao will eat almond tofu. He reacts to session status, not message content.',
          tea: 'Offer almond tofu', poseIdle: 'Vigil', poseTea: 'Almond tofu', poseSleep: 'Meditation', poseWave: 'Nod',
          poseWorking: 'Spear guard', poseWaiting: 'Glowing butterfly', poseDone: 'Salute', poseError: 'Yaksha mask',
          stele1: '1 jade spear', stele2: '2 jade spears', stele3: '3 jade spears', commandHint: 'Xiao summons one jade spear per running subagent, up to three.' },
        zh: { name: '魈', showPet: '显示魈', tap: '向魈打招呼',
          petHint: '魈 · 拖动或按方向键移动，点击互动。',
          idleLine: '歇会儿吧。我来守着。', teaLine: '杏仁豆腐……是美梦的味道。', waveLine: '我在。',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，魈会享用杏仁豆腐。他只响应会话状态，不读取消息内容。',
          tea: '请吃杏仁豆腐', poseIdle: '守望', poseTea: '杏仁豆腐', poseSleep: '静坐冥想', poseWave: '颔首',
          poseWorking: '持枪戒备', poseWaiting: '流光蝶', poseDone: '行礼', poseError: '夜叉面具',
          stele1: '一柄玉枪', stele2: '两柄玉枪', stele3: '三柄玉枪', commandHint: '每名运行中的子代理会让魈召出一柄玉枪，最多三柄。' },
      },
    };
    function normalize(value) {
      // Only `paintedRegions` represented explicit choices in the old format.
      const scenes = {};
      for (const { id } of NATIONS) {
        const painted = Array.isArray(value?.paintedRegions) && value.paintedRegions.includes(id);
        const style = value?.scenes?.[id] ?? (painted ? 'painted' : 'standard1');
        if (typeof style === 'string' && style !== 'standard1' && Object.hasOwn(ART[id], style)) scenes[id] = style;
      }
      return {
        nation: NATIONS.some(n => n.id === value?.nation) ? value.nation : 'off',
        intensity: ['subtle', 'accent'].includes(value?.intensity) ? 'subtle' : 'ambient',
        background: ['preset', 'custom', 'none'].includes(value?.background) ? value.background : 'preset',
        scenes,
        glass: normalizeGlass(value),
        walk: value?.walk === true,
        quests: value?.quests !== false,
        pet: value?.pet !== false,
        motion: value?.motion !== false,
        companion: characters.includes(value?.companion) ? value.companion : 'zhongli',
      };
    }
    function validImage(value) {
      return typeof value === 'string' && value.length <= 2800000 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value);
    }
    const STORED_BYTES = 2 * 1024 * 1024;
    async function prepareImage(file, current) {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || !(file.size > 0 && file.size <= 32 * 1024 * 1024)) throw new Error('Unsupported image');
      const bitmap = await createImageBitmap(file);
      let canvas;
      try {
        if (!current()) return;
        const { width, height } = bitmap;
        if (!(width > 0 && height > 0 && width * height <= 64000000)) throw new Error('Invalid dimensions');
        if (file.size <= STORED_BYTES) return file;
        canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        for (const [edge, quality] of [[3072, 0.88], [2304, 0.82], [1536, 0.76], [1024, 0.7]]) {
          const scale = Math.min(1, edge / Math.max(width, height));
          canvas.width = Math.max(1, Math.round(width * scale));
          canvas.height = Math.max(1, Math.round(height * scale));
          context.imageSmoothingQuality = 'high';
          context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          for (const type of ['image/webp', 'image/jpeg']) {
            const blob = await new Promise(resolve => canvas.toBlob(resolve, type, quality)).catch(() => null);
            if (!current()) return;
            // Unsupported encoders may silently return PNG instead.
            if (blob?.type === type && blob.size > 0 && blob.size <= STORED_BYTES) return blob;
          }
        }
        throw new Error('Cannot fit image into storage');
      } finally {
        bitmap.close();
        if (canvas) canvas.width = canvas.height = 0;
      }
    }
    function tokensFor(state) {
      const nation = NATIONS.find(n => n.id === state.nation);
      if (!nation) return null;
      const pair = values => ({ light: values[0], dark: values[1] });
      const tokens = { '--dsw-alias-bg-base': pair(nation.base), '--dsw-specific-sidebar-fill': pair(nation.sidebar) };
      if (state.intensity === 'subtle') return tokens;
      return {
        ...tokens,
        '--dsw-alias-bg-layer-1': pair(nation.surface), '--dsw-alias-bg-overlay': pair(nation.surface),
        '--dsw-alias-bg-layer-2': pair(nation.nested), '--dsw-alias-border-l1': pair(nation.border),
        '--dsw-alias-border-l2': { light: '#A7B2BE', dark: '#7D8D9C' },
        '--dsw-alias-label-primary': { light: '#242B36', dark: '#E8EDF4' },
        '--dsw-alias-label-secondary': { light: '#566372', dark: '#B5C1CD' },
      };
    }
    return {
      inject: ['slots', 'theme', 'locale', 'layout'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'en', dictionaries.en));
        ctx.effect(() => ctx.locale.register(NS, 'zh', dictionaries.zh));
        ctx.effect(() => ctx.locale.register(NS + '.nations', 'en', Object.fromEntries(NATIONS.flatMap(n => [[n.id, n.en], [n.id + '.subtitle', n.subtitleEn]]))));
        ctx.effect(() => ctx.locale.register(NS + '.nations', 'zh', Object.fromEntries(NATIONS.flatMap(n => [[n.id, n.zh], [n.id + '.subtitle', n.subtitleZh]]))));
        const t = ctx.locale.bind(NS);
        const nt = ctx.locale.bind(NS + '.nations');
        for (const [id, text] of Object.entries(companions)) {
          for (const locale of ['en', 'zh']) ctx.effect(() => ctx.locale.register(NS + '.' + id, locale, text[locale]));
        }
        const companionText = Object.fromEntries(characters.map(id => [id, ctx.locale.bind(NS + '.' + id)]));
        // Companion-specific pose and menu labels can override shared actions.
        const ct = (id, key) => Object.hasOwn(companions[id].en, key) ? companionText[id](key) : t(key);
        let state = defaults;
        let image = '';
        let status = '';
        let imageStatus = '';
        let removeLayer = () => {};
        let alive = true;
        let imageGeneration = 0;
        const pendingReaders = new Set();
        const listeners = new Set();
        let snapshot;
        const publish = () => {
          snapshot = { state, image, status, imageStatus, scheme: ctx.theme.getTheme().active.colorScheme };
          for (const notify of listeners) notify();
        };
        const apply = next => {
          // Dragging a slider must not re-register the global palette on every tick.
          if (state.nation === next.nation && state.intensity === next.intensity) { state = next; return; }
          const tokens = tokensFor(next);
          if (tokens) removeLayer = ctx.theme.overrideTokens(SOURCE, tokens);
          else { removeLayer(); removeLayer = () => {}; }
          state = next;
        };
        ctx.effect(() => {
          try { apply(normalize(JSON.parse(window.localStorage.getItem(KEY) || 'null'))); } catch { state = defaults; }
          try { const stored = window.localStorage.getItem(IMAGE_KEY); if (validImage(stored)) image = stored; } catch {}
          publish();
          return () => {
            alive = false; imageGeneration++;
            for (const reader of pendingReaders) reader.abort();
            pendingReaders.clear();
            removeLayer(); listeners.clear();
          };
        });
        ctx.on('theme/change', publish);
        const choose = next => {
          if ((imageStatus === 'imageLoading' || imageStatus === 'imageOptimizing') &&
              (next.background !== state.background || (next.nation === 'off' && state.nation !== 'off'))) {
            imageGeneration++;
            imageStatus = '';
          }
          try { apply(normalize(next)); } catch { status = 'failed'; publish(); return; }
          try { window.localStorage.setItem(KEY, JSON.stringify(state)); status = 'saved'; } catch { status = 'unsaved'; }
          publish();
        };
        const reset = () => { imageGeneration++; imageStatus = ''; choose(defaults); };
        const styleFor = current => current.scenes[current.nation] ?? 'standard1';
        const selectStyle = style => {
          if (state.nation === 'off' || !Object.hasOwn(ART[state.nation], style)) return;
          choose({ ...state, background: 'preset', scenes: { ...state.scenes, [state.nation]: style } });
        };
        const sourceFor = current => {
          if (current.background === 'none' || current.nation === 'off') return '';
          if (current.background === 'custom' && image) return image;
          const preset = ART[current.nation][styleFor(current)];
          return snapshot.scheme === 'dark' ? preset.dark : preset.light;
        };
        const sceneryChoice = current => current.nation === 'off' && !(current.background === 'custom' && !image) ? 'none' : current.background;
        const selectScenery = background => {
          const activate = background !== 'none' && state.nation === 'off' && (background !== 'custom' || image);
          choose({ ...state, nation: activate ? 'liyue' : state.nation, background });
        };
        const removeImage = () => {
          imageGeneration++;
          image = '';
          try { window.localStorage.removeItem(IMAGE_KEY); imageStatus = 'imageRemoved'; } catch { imageStatus = 'imageDeleteFailed'; }
          choose({ ...state, background: state.background === 'custom' ? 'preset' : state.background });
        };
        const importImage = async file => {
          if (!file || !alive) return;
          const generation = ++imageGeneration;
          const current = () => alive && generation === imageGeneration;
          imageStatus = file.size > STORED_BYTES ? 'imageOptimizing' : 'imageLoading'; publish();
          try {
            const prepared = await prepareImage(file, current);
            if (!current()) return;
            const data = await new Promise((resolve, reject) => {
              const reader = new FileReader(); pendingReaders.add(reader);
              const finish = () => pendingReaders.delete(reader);
              reader.onload = () => { finish(); resolve(reader.result); };
              reader.onerror = reader.onabort = () => { finish(); reject(new Error('Image read failed')); };
              try { reader.readAsDataURL(prepared); } catch (error) { finish(); reject(error); }
            });
            if (!current()) return;
            if (!validImage(data)) throw new Error('Invalid image');
            image = data;
            try { window.localStorage.setItem(IMAGE_KEY, data); imageStatus = prepared === file ? 'imageSaved' : 'imageOptimized'; } catch { imageStatus = 'imageUnsaved'; }
            selectScenery('custom');
          } catch { if (current()) { imageStatus = 'imageFailed'; publish(); } }
        };
        ctx.effect(() => {
          const sync = event => {
            if (![KEY, IMAGE_KEY, null].includes(event.key)) return;
            imageGeneration++;
            try {
              if (event.key === KEY || event.key === null) apply(normalize(JSON.parse(window.localStorage.getItem(KEY) || 'null')));
              if (event.key === IMAGE_KEY || event.key === null) { const stored = window.localStorage.getItem(IMAGE_KEY); image = validImage(stored) ? stored : ''; }
              status = ''; imageStatus = ''; publish();
            } catch { status = 'failed'; publish(); }
          };
          window.addEventListener('storage', sync);
          return () => window.removeEventListener('storage', sync);
        });
        function useView() {
          const value = React.useSyncExternalStore(fn => { listeners.add(fn); return () => listeners.delete(fn); }, () => snapshot);
          React.useSyncExternalStore(fn => ctx.locale.subscribe(fn), () => ctx.locale.getSnapshot());
          return value;
        }
        function Pet({ animate, companion }) {
          const [{ mood, replay }, setPose] = React.useState({ mood: 'idle', replay: 0 });
          const play = name => setPose(previous => ({ mood: name, replay: previous.replay + 1 }));
          const poses = ['idle','tea','sleep','walk','held','wave','working','waiting','done','error'];
          const say = key => ct(companion, key);
          const label = name => say('pose' + name[0].toUpperCase() + name.slice(1));
          const preview = (name, text) => h('button', { className: 'tt-button', type: 'button', key: name,
            'aria-pressed': name === mood, onClick: () => play(name) }, text);
          return h('section', { className: 'tt-pet', 'aria-label': t('previewMotion') },
            h('button', { className: 'tt-pet-portrait', type: 'button', 'aria-label': say('tap'), onClick: () => play('wave') }, h(CompanionArt, { character: companion, mood, animate, key: replay })),
            h('div', { className: 'tt-pet-info' }, h('strong', null, t('previewMotion')),
              h('div', { className: 'tt-pet-actions' }, ...poses.map(name => preview(name, label(name)))),
              h('div', null, h('strong', null, t('poseCommand')), ' ', h('span', { className: 'tt-muted' }, say('commandHint'))),
              h('div', { className: 'tt-pet-actions', role: 'group', 'aria-label': t('poseCommand') },
                ...[1,2,3].map(n => preview('command' + n, say('stele' + n))))));
        }
        function SceneStyles({ value }) {
          const current = value.state;
          if (current.nation === 'off' || current.background !== 'preset') return null;
          const scheme = value.scheme === 'dark' ? 'dark' : 'light';
          return h('div', { className: 'tt-scenes', role: 'group', 'aria-label': t('sceneStyle') },
            ...Object.keys(ART[current.nation]).map(style => h('button', {
              type: 'button', className: 'tt-button', key: style,
              'aria-pressed': styleFor(current) === style, onClick: () => selectStyle(style),
            }, h('img', { src: ART[current.nation][style][scheme], alt: '', decoding: 'async' }), t(style))));
        }
        function Journal({ value }) {
          const group = React.useId();
          const active = value.state.nation;
          const title = id => id === 'off' ? t('off') : nt(id);
          const scene = sourceFor(value.state);
          return h('div', { className: 'tt-journal' },
            h('fieldset', { className: 'tt-quests' }, h('legend', null, '✦  ', t('nation')),
              ...[...NATIONS, { id: 'off' }].map(({ id }) => h('label', { key: id, className: 'tt-quest' },
                h('input', { type: 'radio', name: group, value: id, checked: active === id, onChange: () => choose({ ...state, nation: id }) }),
                h('span', null, title(id)), h('span', { 'aria-hidden': true }, active === id ? '◆' : '›')))),
            h('div', { className: 'tt-sheet' },
              scene && h('img', { className: 'tt-panorama', src: scene, alt: '' }),
              h('div', { className: 'tt-chapter' }, h('h3', null, title(active)),
                h('p', { className: 'tt-muted' }, active === 'off' ? t('hint') : scene ? nt(active + '.subtitle') : t('none')),
                h(SceneStyles, { value }),
                active !== 'off' && value.state.background !== 'preset' && h('button', { className: 'tt-button', type: 'button', onClick: () => selectScenery('preset') }, t('enableScene')))));
        }
        __GLASS_CONTROLS__
        function Settings({ value, section }) {
          const current = value.state;
          const reduced = useReducedMotion();
          const group = React.useId();
          if (section === 'nation') return h(React.Fragment, null,
            h(Journal, { value }),
            h('div', { className: 'tt-controls' },
              h('label', null, t('intensity'), ' ', h('select', { className: 'tt-select', value: current.intensity, onChange: e => choose({ ...state, intensity: e.target.value }) }, h('option', { value: 'ambient' }, t('ambient')), h('option', { value: 'subtle' }, t('subtle')))),
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', checked: current.quests, onChange: e => choose({ ...state, quests: e.target.checked }) }), ' ', t('quests'))),
            h('div', { className: 'tt-controls' }, h('button', { type: 'button', className: 'tt-button', onClick: reset }, t('restore'))));
          if (section === 'glassTitle') return h(React.Fragment, null,
            h('div', { className: 'tt-controls' },
              h('label', null, t('scenery'), ' ', h('select', { className: 'tt-select', value: sceneryChoice(current), onChange: e => selectScenery(e.target.value) }, ...['preset', 'custom', 'none'].map(id => h('option', { key: id, value: id }, t(id)))))),
            h(SceneStyles, { value }),
            current.background === 'custom' && !value.image && h('p', { className: 'tt-muted' }, t('imageMissing')),
            h('label', { className: 'tt-controls' }, t('upload'), h('input', { className: 'tt-file', type: 'file', accept: 'image/png,image/jpeg,image/webp', onChange: e => { const file = e.target.files?.[0]; e.target.value = ''; void importImage(file); } })),
            h('p', { className: 'tt-muted' }, t('imageHint')),
            h('div', { className: 'tt-controls' },
              value.image && h('button', { className: 'tt-button', type: 'button', onClick: removeImage }, t('remove')),
              h('div', { role: 'status', className: 'tt-status' }, value.imageStatus ? t(value.imageStatus) : '')),
            h('p', { className: 'tt-muted tt-glass-hint' }, t(sourceFor(current) ? 'glassHint' : 'glassOff')),
            h('p', { className: 'tt-muted tt-glass-restricted' }, t('glassRestricted')),
            sourceFor(current) && !current.glass.main.transparency && h('div', { className: 'tt-controls tt-glass-hint', role: 'status' }, t('hiddenPicture'),
              h('button', { className: 'tt-button', type: 'button', onClick: () => choose({ ...state, glass: { ...state.glass, main: { ...state.glass.main, transparency: 100 } } }) }, t('showPicture'))),
            h(GlassControls, { value }));
          const hint = reduced ? t('reduced') : current.motion ? ct(current.companion, 'restHint') : current.walk ? t('paused') : ct(current.companion, 'petHint');
          return h(React.Fragment, null,
            h('fieldset', { className: 'tt-quests tt-companions' }, h('legend', null, '✦  ', t('pet')),
              ...characters.map(id => h('label', { key: id, className: 'tt-quest' },
                h('input', { type: 'radio', name: group, value: id, checked: current.companion === id, onChange: () => choose({ ...state, companion: id }) }),
                h('span', null, ct(id, 'name')), h('span', { 'aria-hidden': true }, current.companion === id ? '◆' : '›')))),
            h('div', { className: 'tt-controls' },
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', checked: current.pet, onChange: e => choose({ ...state, pet: e.target.checked }) }), ' ', ct(current.companion, 'showPet')),
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', disabled: !current.walk && (reduced || !current.pet || !current.motion), checked: current.walk, onChange: e => choose({ ...state, walk: e.target.checked }) }), ' ', t('walk')),
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', checked: current.motion, onChange: e => choose({ ...state, motion: e.target.checked }) }), ' ', t('motion'))),
            (current.pet || reduced) && h('p', { className: 'tt-muted' }, hint),
            h(Pet, { animate: current.motion && !reduced, companion: current.companion }));
        }
        __FLOATING__
        __SIDEBAR__
        function sessionPhase(status) {
          if (!status) return 'unknown';
          if (status.pendingInteraction) return 'waiting';
          if (status.running) return 'working';
          if (status.completionFailed) return 'error';
          return status.running === false ? 'idle' : 'unknown';
        }
        function reaction(previous, id, phase) {
          if (!id || previous.id !== id || previous.phase === phase) return null;
          if (phase === 'error') return 'error';
          return phase === 'idle' && ['working', 'waiting'].includes(previous.phase) ? 'done' : null;
        }
        // Match the Session panel's local descendants. Only walk held catalogs;
        // never open a child or retain its messages to drive an animation.
        function localAgents({ projectionsBySession: catalogs, byId }, id) {
          const agents = [];
          if (!id || !catalogs) return agents;
          const seen = new Set([id]), pending = [id];
          while (pending.length) {
            const parent = pending.pop();
            for (const entry of catalogs[parent]?.values?.subagentCatalog ?? []) {
              const child = entry.id;
              if (!child || seen.has(child) || entry.mode === 'external') continue;
              seen.add(child);
              const row = byId[child];
              agents.push({ id: child, running: row?.running === true });
              if (row?.formatStatus !== 'migration-required' && catalogs[child]?.state !== 'migration-required') pending.push(child);
            }
          }
          return agents;
        }
        function sameAgents(a, b) {
          return a.length === b.length && a.every((agent, i) => agent.id === b[i].id && agent.running === b[i].running);
        }
        function steleCount(agents, table) {
          let count = 0;
          for (const agent of agents) {
            if ((table.get(agent.id)?.running ?? agent.running) === true && ++count === 3) break;
          }
          return count;
        }
        function petActivity(id, phase, count, flash) {
          if (!id) return 'idle';
          if (phase === 'waiting') return 'waiting';
          if (flash && flash.id === id && flash.phase === phase) return flash.name;
          if (count) return 'command' + count;
          return phase === 'working' ? 'working' : 'idle';
        }
        function SessionCompanion({ value, usePanelInfo, useSessions, useSessionStatus }) {
          const inChat = usePanelInfo(info => info.activePanelId === null);
          const id = useSessions(s => inChat ? Object.values(s.byId).find(row => row.retainedBy?.mainView > 0)?.id : undefined);
          const phase = useSessionStatus(table => sessionPhase(id && table.get(id)));
          const agents = useSessions(s => localAgents(s, id), sameAgents);
          const count = useSessionStatus(table => steleCount(agents, table));
          const previous = React.useRef({ id, phase });
          const [flash, setFlash] = React.useState(null);
          React.useEffect(() => {
            const name = reaction(previous.current, id, phase);
            previous.current = { id, phase };
            setFlash(name ? { id, phase, name } : null);
            if (!name) return;
            const timer = window.setTimeout(() => setFlash(null), name === 'error' ? 6000 : 3600);
            return () => window.clearTimeout(timer);
          }, [id, phase]);
          const activity = petActivity(id, phase, count, flash);
          return h(FloatingPet, { value, activity });
        }
        function Scenery({ usePanelInfo, useSessions, useSessionStatus }) {
          const value = useView();
          const source = sourceFor(value.state);
          const [hidden, setHidden] = React.useState(false);
          React.useEffect(() => {
            const down = e => { if (e.altKey && e.shiftKey && e.code === 'KeyH') setHidden(true); };
            const up = e => { if (!e.altKey || !e.shiftKey || e.code === 'KeyH') setHidden(false); };
            window.addEventListener('keydown', down);
            window.addEventListener('keyup', up);
            window.addEventListener('blur', up);
            return () => {
              window.removeEventListener('keydown', down);
              window.removeEventListener('keyup', up);
              window.removeEventListener('blur', up);
            };
          }, []);
          return h(React.Fragment, null, h('style', null, css),
            value.state.quests && h(QuestSidebar, { value }),
            !hidden && source && h(Wallpaper, { source, glass: value.state.glass }),
            value.state.pet && h(SessionCompanion, { value, usePanelInfo, useSessions, useSessionStatus }));
        }
        function Panel({ view, standalone = false }) {
          const value = useView();
          const current = value.state;
          const [section, setSection] = React.useState('nation');
          if (view === 'summary') return h('span', null, current.nation === 'off' ? t('off') : nt(current.nation));
          return h('section', { className: 'tt-panel', style: { colorScheme: value.scheme }, 'aria-label': t('title') }, h('style', null, css),
            h('div', { className: 'tt-head' }, h(standalone ? 'h1' : 'h3', null, t('title')),
              standalone && h('button', { type: 'button', className: 'tt-button', onClick: () => ctx.layout.selectPanel(null) }, '← ', t('back'))),
            h('div', { className: 'tt-sections', role: 'group', 'aria-label': t('settings') },
              ...['nation','glassTitle','pet'].map(key => h('button', { type: 'button', key, className: 'tt-button', 'aria-pressed': section === key, onClick: () => setSection(key) }, t(key)))),
            h('div', { className: 'tt-status', role: 'status' }, current.nation === 'off' ? t('off') : nt(current.nation), value.status && ' · ' + t(value.status)),
            h(Settings, { value, section }),
            h('p', { className: 'tt-muted' }, t('unofficial')));
        }
        function ThemePage() {
          return h('div', { className: 'tt-page' }, h(Panel, { standalone: true }));
        }
        function ThemeIcon({ size, active }) {
          return h('svg', { width: size, height: size, viewBox: '0 0 24 24', stroke: 'currentColor', fill: 'none', strokeWidth: 1.7, strokeLinejoin: 'round', 'aria-hidden': true },
            h('path', { d: 'M3 6Q3 4 5 4H19Q21 4 21 6V18Q21 20 19 20H5Q3 20 3 18ZM3 16L9 10L14 15L17 12L21 16', fill: active ? 'currentColor' : 'none', fillOpacity: .15 }),
            h('path', { d: 'M15 6L15.9 8.1L18 9L15.9 9.9L15 12L14.1 9.9L12 9L14.1 8.1Z', fill: 'currentColor', stroke: 'none' }));
        }
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({ name: 'plugins.bundle.config', key: SOURCE }, Panel));
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'teyvat-journal', label: () => t('title'), order: -100 }, Scenery));
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: NS }, ThemePage));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: NS, label: () => t('title'), order: Number.MAX_SAFE_INTEGER }, ThemeIcon));
      },
    };
  },
});
