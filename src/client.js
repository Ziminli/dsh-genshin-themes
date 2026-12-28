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
        followColor: 'Match quest list to region color', regionColor: 'Region color', resetColor: 'Reset this color',
        recentColors: 'Recent colors',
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
        followColor: '任务列表跟随地区主题色', regionColor: '地区主题色', resetColor: '恢复本地区默认色',
        recentColors: '最近使用的颜色',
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
      venti: {
        en: { name: 'Venti', showPet: 'Show Venti', tap: 'Greet Venti',
          petHint: 'Venti · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'Hear that? The breeze is humming a new tune.', teaLine: 'I’ll play the lyre. You can hum along!', waveLine: 'There you are! I saved you a verse.',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Venti will play his lyre. He reacts to session status, not message content.',
          tea: 'Play the lyre', poseIdle: 'In the breeze', poseTea: 'Lyre', poseSleep: 'Nap', poseWave: 'Greeting',
          poseWorking: 'Call the wind', poseWaiting: 'Waiting for input', poseDone: 'Final note', poseError: 'Missed note',
          workingLine: 'The wind is picking up. Work is underway.', waitingLine: 'Your cue! I’m waiting for your input.', doneLine: 'That’s the last note of this turn.', errorLine: 'Something went off key. Check the conversation for the error.',
          stele1: '1 Anemo Crystalfly', stele2: '2 Anemo Crystalflies', stele3: '3 Anemo Crystalflies', commandHint: 'Venti calls one Anemo Crystalfly per running subagent, up to three.' },
        zh: { name: '温迪', showPet: '显示温迪', tap: '向温迪打招呼',
          petHint: '温迪 · 拖动或按方向键移动，点击互动。',
          idleLine: '听，风又在哼一首新曲子呢。', teaLine: '我来弹琴，你跟着哼，好不好？', waveLine: '你来啦！特意给你留了一句诗。',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，温迪会弹奏竖琴。他只响应会话状态，不读取消息内容。',
          tea: '弹奏竖琴', poseIdle: '听风', poseTea: '弹琴', poseSleep: '小憩', poseWave: '致意',
          poseWorking: '唤风', poseWaiting: '等你回应', poseDone: '尾音', poseError: '走调',
          workingLine: '起风啦，正在处理呢。', waitingLine: '轮到你啦，等你回应哦。', doneLine: '本轮的最后一个音符落下啦。', errorLine: '哎呀，走调了。请查看对话里的错误信息。',
          stele1: '一只风晶蝶', stele2: '两只风晶蝶', stele3: '三只风晶蝶', commandHint: '每名运行中的子代理会让温迪召来一只风晶蝶，最多三只。' },
      },
      aether: {
        en: { name: 'Aether', showPet: 'Show Aether', tap: 'Greet Aether',
          petHint: 'Aether · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'Where should we go next?', teaLine: 'How about a round of cards?', waveLine: 'Ready to set out?',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Aether will play cards. He reacts to session status, not message content.',
          tea: 'Play cards', poseIdle: 'At rest', poseTea: 'Cards', poseSleep: 'Nap', poseWave: 'Greeting',
          poseWorking: 'Map a route', poseWaiting: 'Waiting for input', poseDone: 'Turn ended', poseError: 'Wrong turn',
          workingLine: 'I’m marking our route on the map.', waitingLine: 'Which way? I’m waiting for your input.', doneLine: 'That’s the end of this leg of the journey.', errorLine: 'We took a wrong turn. Check the conversation for the error.',
          stele1: '1 golden star', stele2: '2 golden stars', stele3: '3 golden stars', commandHint: 'Aether summons one golden star per running subagent, up to three.' },
        zh: { name: '空', showPet: '显示空', tap: '向空打招呼',
          petHint: '空 · 拖动或按方向键移动，点击互动。',
          idleLine: '下一站去哪儿呢？', teaLine: '休息一下，来打局牌吧？', waveLine: '准备好出发了吗？',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，空会打牌。他只响应会话状态，不读取消息内容。',
          tea: '打牌', poseIdle: '旅途暂歇', poseTea: '打牌', poseSleep: '小憩', poseWave: '致意',
          poseWorking: '规划路线', poseWaiting: '等你回应', poseDone: '本轮结束', poseError: '迷路',
          workingLine: '我正在地图上标出路线。', waitingLine: '往哪儿走？等你来决定。', doneLine: '这段旅程告一段落了。', errorLine: '走错路了。请查看对话里的错误信息。',
          stele1: '一颗金星', stele2: '两颗金星', stele3: '三颗金星', commandHint: '每名运行中的子代理会让空召出一颗金星，最多三颗。' },
      },
      lumine: {
        en: { name: 'Lumine', showPet: 'Show Lumine', tap: 'Greet Lumine',
          petHint: 'Lumine · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'We can watch the stars from here.', teaLine: 'This scent reminds me of home.', waveLine: 'Come see what I found!',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Lumine will smell a flower. She reacts to session status, not message content.',
          tea: 'Smell a flower', poseIdle: 'At rest', poseTea: 'Smell a flower', poseSleep: 'Nap', poseWave: 'Greeting',
          poseWorking: 'Trace a constellation', poseWaiting: 'Waiting for input', poseDone: 'Turn ended', poseError: 'Lost star',
          workingLine: 'I’m tracing a path between the stars.', waitingLine: 'Which star comes next? I’m waiting for your input.', doneLine: 'That’s the last star for this turn.', errorLine: 'A star went missing. Check the conversation for the error.',
          stele1: '1 Inteyvat', stele2: '2 Inteyvats', stele3: '3 Inteyvats', commandHint: 'Lumine summons one Inteyvat per running subagent, up to three.' },
        zh: { name: '荧', showPet: '显示荧', tap: '向荧打招呼',
          petHint: '荧 · 拖动或按方向键移动，点击互动。',
          idleLine: '这里正适合看星星呢。', teaLine: '这花香，让我想起了故乡。', waveLine: '快来看看我发现了什么！',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，荧会闻花香。她只响应会话状态，不读取消息内容。',
          tea: '闻花香', poseIdle: '旅途暂歇', poseTea: '闻花香', poseSleep: '小憩', poseWave: '致意',
          poseWorking: '勾勒星座', poseWaiting: '等你回应', poseDone: '本轮结束', poseError: '星光失落',
          workingLine: '我正在把星星连成星座。', waitingLine: '接下来是哪颗星？等你回应。', doneLine: '这是本轮的最后一颗星。', errorLine: '有颗星不见了。请查看对话里的错误信息。',
          stele1: '一朵因提瓦特花', stele2: '两朵因提瓦特花', stele3: '三朵因提瓦特花', commandHint: '每名运行中的子代理会让荧召出一朵因提瓦特花，最多三朵。' },
      },
      raiden: {
        en: { name: 'Raiden Shogun (Ei)', showPet: 'Show Raiden Shogun (Ei)', tap: 'Greet Ei',
          petHint: 'Raiden Shogun (Ei) · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'Even thunder falls silent now and then.', teaLine: 'Just one more skewer of dango.', waveLine: 'Come, sit with me.',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Ei will eat tricolor dango. She reacts to session status, not message content.',
          tea: 'Eat tricolor dango', poseIdle: 'At rest', poseTea: 'Eat tricolor dango', poseSleep: 'Nap', poseWave: 'Wave',
          poseWorking: 'Meditate with the Electro eye', poseWaiting: 'Waiting for input', poseDone: 'Bow', poseError: 'Fading spark',
          workingLine: 'The Electro eye watches as I meditate.', waitingLine: 'I await your decision.', doneLine: 'This turn has ended.', errorLine: 'The spark has faded. Check the conversation for the error.',
          stele1: '1 Electro sigil', stele2: '2 Electro sigils', stele3: '3 Electro sigils', commandHint: 'Ei summons one Electro sigil per running subagent, up to three.' },
        zh: { name: '雷电将军（影）', showPet: '显示雷电将军（影）', tap: '向影打招呼',
          petHint: '雷电将军（影） · 拖动或按方向键移动，点击互动。',
          idleLine: '雷鸣也有停歇之时。', teaLine: '三彩团子……再来一串吧。', waveLine: '来，坐在我身旁吧。',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，影会吃三彩团子。她只响应会话状态，不读取消息内容。',
          tea: '吃三彩团子', poseIdle: '静候', poseTea: '吃三彩团子', poseSleep: '小憩', poseWave: '挥手致意',
          poseWorking: '雷眼冥想', poseWaiting: '等你回应', poseDone: '鞠躬致意', poseError: '电光渐熄',
          workingLine: '雷眼已开，我正静心冥想。', waitingLine: '我在等你的决定。', doneLine: '本轮到此为止。', errorLine: '电光消散了。请查看对话里的错误信息。',
          stele1: '一枚雷印', stele2: '两枚雷印', stele3: '三枚雷印', commandHint: '每名运行中的子代理会让影召出一枚雷印，最多三枚。' },
      },
      ganyu: {
        en: { name: 'Ganyu', showPet: 'Show Ganyu', tap: 'Greet Ganyu',
          petHint: 'Ganyu · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'The harbor is quiet for once.', teaLine: 'Qingxin tastes best fresh from the mountains.', waveLine: 'Oh, hello! Have you been waiting long?',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Ganyu will enjoy Qingxin flowers. She reacts to session status, not message content.',
          tea: 'Enjoy Qingxin flowers', poseIdle: 'At rest', poseTea: 'Enjoy Qingxin flowers', poseSleep: 'Nap', poseWave: 'Wave',
          poseWorking: 'Write in a ledger', poseWaiting: 'Waiting for input', poseDone: 'Bow', poseError: 'Missed deadline',
          workingLine: 'I’m entering the figures in my ledger.', waitingLine: 'Could you confirm this entry?', doneLine: 'That’s the last entry for this turn.', errorLine: 'Oh no, I missed the deadline! Check the conversation for the error.',
          stele1: '1 Ice Lotus', stele2: '2 Ice Lotuses', stele3: '3 Ice Lotuses', commandHint: 'Ganyu summons one Ice Lotus per running subagent, up to three.' },
        zh: { name: '甘雨', showPet: '显示甘雨', tap: '向甘雨打招呼',
          petHint: '甘雨 · 拖动或按方向键移动，点击互动。',
          idleLine: '港口难得这么安静呢。', teaLine: '刚从山上采来的清心，味道最好了。', waveLine: '啊，你好！没让你久等吧？',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，甘雨会品尝清心。她只响应会话状态，不读取消息内容。',
          tea: '品尝清心', poseIdle: '静候', poseTea: '品尝清心', poseSleep: '小憩', poseWave: '挥手致意',
          poseWorking: '填写账簿', poseWaiting: '等你回应', poseDone: '鞠躬致意', poseError: '错过期限',
          workingLine: '我正在把这些数字记到账簿上。', waitingLine: '这一笔，可以请你确认一下吗？', doneLine: '这是本轮的最后一笔。', errorLine: '糟了，错过期限了！请查看对话里的错误信息。',
          stele1: '一朵冰莲', stele2: '两朵冰莲', stele3: '三朵冰莲', commandHint: '每名运行中的子代理会让甘雨召出一朵冰莲，最多三朵。' },
      },
      diluc: {
        en: { name: 'Diluc', showPet: 'Show Diluc', tap: 'Greet Diluc',
          petHint: 'Diluc · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'All quiet at the winery.', teaLine: 'Fresh grape juice. Care for a glass?', waveLine: 'Good to see you.',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Diluc will drink grape juice. He reacts to session status, not message content.',
          tea: 'Drink grape juice', poseIdle: 'At rest', poseTea: 'Drink grape juice', poseSleep: 'Nap', poseWave: 'Nod',
          poseWorking: 'Falcon on glove', poseWaiting: 'Waiting for input', poseDone: 'Bow', poseError: 'Dying embers',
          workingLine: 'My falcon and I are keeping watch.', waitingLine: 'Your call. I’ll wait.', doneLine: 'My watch has ended.', errorLine: 'The embers are dying. Check the conversation for the error.',
          stele1: '1 Pyro flame', stele2: '2 Pyro flames', stele3: '3 Pyro flames', commandHint: 'Diluc summons one Pyro flame per running subagent, up to three.' },
        zh: { name: '迪卢克', showPet: '显示迪卢克', tap: '向迪卢克打招呼',
          petHint: '迪卢克 · 拖动或按方向键移动，点击互动。',
          idleLine: '酒庄一切如常。', teaLine: '刚榨的葡萄汁。要来一杯吗？', waveLine: '你来了。',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，迪卢克会喝葡萄汁。他只响应会话状态，不读取消息内容。',
          tea: '喝葡萄汁', poseIdle: '静候', poseTea: '喝葡萄汁', poseSleep: '小憩', poseWave: '点头致意',
          poseWorking: '猎鹰停在手套上', poseWaiting: '等你回应', poseDone: '鞠躬致意', poseError: '余烬渐熄',
          workingLine: '我和猎鹰正留意四周的动静。', waitingLine: '等你决定。', doneLine: '本轮值守结束。', errorLine: '余烬快熄灭了。请查看对话里的错误信息。',
          stele1: '一簇火焰', stele2: '两簇火焰', stele3: '三簇火焰', commandHint: '每名运行中的子代理会让迪卢克召出一簇火焰，最多三簇。' },
      },
      paimon: {
        en: { name: 'Paimon', showPet: 'Show Paimon', tap: 'Greet Paimon',
          petHint: 'Paimon · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'Where should we fly next?', teaLine: 'Save some honey roast for Paimon!', waveLine: 'Hey, over here!',
          restHint: 'Turn off flight, close the menu and move the pointer away. After 8 idle seconds, Paimon will eat a honey roast. She reacts to session status, not message content.',
          walk: 'Take flight', poseWalk: 'Flying', paused: 'Flight is paused. Enable animation to resume.',
          reduced: 'Your system’s reduced-motion setting pauses animation and flight. You can still preview each pose.',
          tea: 'Eat a honey roast', poseIdle: 'Hover', poseTea: 'Eat a honey roast', poseSleep: 'Nap', poseWave: 'Wave',
          poseWorking: 'Chart a constellation', poseWaiting: 'Waiting for input', poseDone: 'Cheer', poseError: 'Feeling sad',
          workingLine: 'Paimon’s mapping out the stars!', waitingLine: 'Which way should we go?', doneLine: 'That’s it for this turn!', errorLine: 'The stars are fading! Check the conversation for the error.',
          stele1: '1 guiding star', stele2: '2 guiding stars', stele3: '3 guiding stars', commandHint: 'Paimon summons one guiding star per running subagent, up to three.' },
        zh: { name: '派蒙', showPet: '显示派蒙', tap: '向派蒙打招呼',
          petHint: '派蒙 · 拖动或按方向键移动，点击互动。',
          idleLine: '接下来飞去哪儿呢？', teaLine: '给派蒙留一点蜜酱胡萝卜煎肉！', waveLine: '喂，看这边！',
          restHint: '关闭飞行，收起菜单并移开鼠标。静候 8 秒后，派蒙会吃蜜酱胡萝卜煎肉。她只响应会话状态，不读取消息内容。',
          walk: '飞行', poseWalk: '飞行', paused: '飞行已暂停。开启动画后恢复。',
          reduced: '系统已启用减少动态效果，动画和飞行已暂停，仍可预览各个姿势。',
          tea: '吃蜜酱胡萝卜煎肉', poseIdle: '悬停', poseTea: '吃蜜酱胡萝卜煎肉', poseSleep: '小憩', poseWave: '挥手致意',
          poseWorking: '绘制星座图', poseWaiting: '等你回应', poseDone: '欢呼庆祝', poseError: '难过',
          workingLine: '派蒙正在画星座图！', waitingLine: '接下来往哪边走呀？', doneLine: '这一轮就到这里啦！', errorLine: '星光变暗了！请查看对话里的错误信息。',
          stele1: '一颗引路星', stele2: '两颗引路星', stele3: '三颗引路星', commandHint: '每名运行中的子代理会让派蒙召出一颗引路星，最多三颗。' },
      },
      klee: {
        en: { name: 'Klee', showPet: 'Show Klee', tap: 'Greet Klee',
          petHint: 'Klee · Drag or use arrow keys to move. Click for actions.',
          idleLine: 'Where should we hide our treasure?', teaLine: 'Come here, Dodoco! Time for a hug!', waveLine: 'Hi! Want to go treasure hunting?',
          restHint: 'Turn off walking, close the menu and move the pointer away. After 8 idle seconds, Klee will hug Dodoco. She reacts to session status, not message content.',
          tea: 'Hug Dodoco', poseIdle: 'At rest', poseTea: 'Hug Dodoco', poseSleep: 'Nap', poseWave: 'Wave',
          poseWorking: 'Craft a Jumpy Dumpty', poseWaiting: 'Waiting for input', poseDone: 'Celebrate', poseError: 'Feeling sad',
          workingLine: 'I’m making a Jumpy Dumpty for Dodoco!', waitingLine: 'Which color should I use next?', doneLine: 'Hooray! That’s a wrap!', errorLine: 'Oh no… Something went wrong. Check the conversation for the error.',
          stele1: '1 Jumpy Dumpty', stele2: '2 Jumpy Dumpties', stele3: '3 Jumpy Dumpties', commandHint: 'Klee summons one Jumpy Dumpty per running subagent, up to three.' },
        zh: { name: '可莉', showPet: '显示可莉', tap: '向可莉打招呼',
          petHint: '可莉 · 拖动或按方向键移动，点击互动。',
          idleLine: '把宝藏藏在哪儿好呢？', teaLine: '嘟嘟可，快来抱抱！', waveLine: '嗨！要一起去寻宝吗？',
          restHint: '关闭散步，收起菜单并移开鼠标。静候 8 秒后，可莉会抱抱嘟嘟可。她只响应会话状态，不读取消息内容。',
          tea: '抱抱嘟嘟可', poseIdle: '静候', poseTea: '抱抱嘟嘟可', poseSleep: '小憩', poseWave: '挥手致意',
          poseWorking: '制作蹦蹦炸弹', poseWaiting: '等你回应', poseDone: '欢呼庆祝', poseError: '难过',
          workingLine: '可莉正在给嘟嘟可制作蹦蹦炸弹！', waitingLine: '接下来用什么颜色呢？', doneLine: '好耶！这一轮结束啦！', errorLine: '呜……出错了。请查看对话里的错误信息。',
          stele1: '一枚蹦蹦炸弹', stele2: '两枚蹦蹦炸弹', stele3: '三枚蹦蹦炸弹', commandHint: '每名运行中的子代理会让可莉召出一枚蹦蹦炸弹，最多三枚。' },
      },
    };
    function validColor(color) { return typeof color === 'string' && /^#[a-f\d]{6}$/i.test(color); }
    function normalize(value) {
      // Only `paintedRegions` represented explicit choices in the old format.
      const scenes = {};
      const colors = {};
      const recentColors = {};
      for (const { id } of NATIONS) {
        const color = value?.colors?.[id];
        if (validColor(color)) colors[id] = color.toUpperCase();
        const saved = value?.recentColors?.[id];
        if (Array.isArray(saved)) {
          const previous = new Set();
          for (const entry of saved) {
            if (validColor(entry) && entry.toUpperCase() !== colors[id]) previous.add(entry.toUpperCase());
            if (previous.size === 5) break;
          }
          if (previous.size) recentColors[id] = [...previous];
        }
        const painted = Array.isArray(value?.paintedRegions) && value.paintedRegions.includes(id);
        const style = value?.scenes?.[id] ?? (painted ? 'painted' : 'standard1');
        if (typeof style === 'string' && style !== 'standard1' && Object.hasOwn(ART[id], style)) scenes[id] = style;
      }
      return {
        nation: NATIONS.some(n => n.id === value?.nation) ? value.nation : 'off',
        intensity: ['subtle', 'accent'].includes(value?.intensity) ? 'subtle' : 'ambient',
        background: ['preset', 'custom', 'none'].includes(value?.background) ? value.background : 'preset',
        scenes,
        colors, recentColors, followColor: value?.followColor === true,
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
    const rgb = hex => hex.slice(1).match(/../g).map(part => parseInt(part, 16));
    function mix(base, hue, amount) {
      const target = rgb(hue);
      return '#' + rgb(base).map((v, i) => Math.round(v + (target[i] - v) * amount).toString(16).padStart(2, '0')).join('').toUpperCase();
    }
    function luminance(hex) {
      const [r,g,b] = rgb(hex).map(v => v <= 10 ? v/3294.6 : ((v/255 + .055)/1.055)**2.4);
      return .2126*r + .7152*g + .0722*b;
    }
    function palette(state) {
      const preset = NATIONS.find(n => n.id === state.nation);
      if (!preset) return null;
      const custom = state.colors[preset.id];
      const result = { ...preset };
      // Bound surface brightness independently of the user-selected hue.
      const light = custom || preset.brand[0], dark = custom || preset.brand[1];
      result.accent = [light, dark];
      for (let i = 0; i < 2; i++) {
        const original = result.accent[i];
        for (let step = 1; step <= 20 && (i ? luminance(result.accent[i]) < .54 : luminance(result.accent[i]) > .10); step++) {
          result.accent[i] = mix(original, i ? '#FFFFFF' : '#000000', step / 20);
        }
      }
      for (const [key, amount, darkAmount] of [['base',.105,.10], ['sidebar',.145,.16], ['surface',.05,.18], ['nested',.15,.23], ['border',.32,.42]]) {
        const paper = custom ? '#FFFFFF' : preset[key][0];
        let day = mix(paper, light, custom ? amount : amount * .58);
        if (key !== 'border') while (luminance(day) < .735) day = mix(day, '#FFFFFF', .1);
        let night = custom ? mix('#12151C', dark, darkAmount) : preset[key][1];
        if (key !== 'border') while (luminance(night) > .072) night = mix(night, '#000000', .1);
        result[key] = [day, night];
      }
      return result;
    }
    function tokensFor(state) {
      const nation = palette(state);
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
          if (state.nation === next.nation && state.intensity === next.intensity &&
              state.colors[state.nation] === next.colors[next.nation]) { state = next; return; }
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
        const setColor = (id, color) => choose({
          ...state, colors: { ...state.colors, [id]: color },
          recentColors: { ...state.recentColors, [id]: [state.colors[id], ...(state.recentColors[id] || [])] },
        });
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
        function RegionPicker({ id, color }) {
          const input = React.useRef(null);
          // Native `change` commits the picker; React `onChange` also fires while dragging.
          React.useEffect(() => {
            const node = input.current;
            const commit = () => setColor(id, node.value);
            node.addEventListener('change', commit);
            return () => node.removeEventListener('change', commit);
          }, [id]);
          return h('input', { ref: input, type: 'color', defaultValue: color,
            style: { cursor: 'pointer', width: 44, height: 30 } });
        }
        function Settings({ value, section }) {
          const current = value.state;
          const reduced = useReducedMotion();
          const group = React.useId();
          if (section === 'nation') return h(React.Fragment, null,
            h(Journal, { value }),
            current.nation !== 'off' && h('div', { className: 'tt-controls' },
              h('label', { className: 'tt-controls' }, t('regionColor'), h(RegionPicker, {
                key: current.nation + (current.colors[current.nation] || value.scheme), id: current.nation,
                color: current.colors[current.nation] || NATIONS.find(n => n.id === current.nation).brand[Number(value.scheme === 'dark')],
              })), h('button', { type: 'button', className: 'tt-button', disabled: !current.colors[current.nation],
                onClick: () => setColor(current.nation, null) }, t('resetColor')),
              current.recentColors[current.nation] && h('div', { className: 'tt-controls', role: 'group', 'aria-label': t('recentColors') },
                h('span', { className: 'tt-muted' }, t('recentColors')),
                ...current.recentColors[current.nation].map(color => h('button', {
                  key: color, type: 'button', title: color, 'aria-label': `${t('regionColor')} ${color}`,
                  style: { backgroundColor: color, border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '50%', width: 24, height: 24, padding: 0, cursor: 'pointer' },
                  onClick: () => setColor(current.nation, color),
                })))),
            h('div', { className: 'tt-controls' },
              h('label', null, t('intensity'), ' ', h('select', { className: 'tt-select', value: current.intensity, onChange: e => choose({ ...state, intensity: e.target.value }) }, h('option', { value: 'ambient' }, t('ambient')), h('option', { value: 'subtle' }, t('subtle')))),
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', checked: current.quests, onChange: e => choose({ ...state, quests: e.target.checked }) }), ' ', t('quests')),
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', disabled: !current.quests || current.nation === 'off', checked: current.followColor, onChange: e => choose({ ...state, followColor: e.target.checked }) }), ' ', t('followColor'))),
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
          const hint = ct(current.companion, reduced ? 'reduced' : current.motion ? 'restHint' : current.walk ? 'paused' : 'petHint');
          return h(React.Fragment, null,
            h('fieldset', { className: 'tt-quests tt-companions' }, h('legend', null, '✦  ', t('pet')),
              ...characters.map(id => h('label', { key: id, className: 'tt-quest' },
                h('input', { type: 'radio', name: group, value: id, checked: current.companion === id, onChange: () => choose({ ...state, companion: id }) }),
                h('span', null, ct(id, 'name')), h('span', { 'aria-hidden': true }, current.companion === id ? '◆' : '›')))),
            h('div', { className: 'tt-controls' },
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', checked: current.pet, onChange: e => choose({ ...state, pet: e.target.checked }) }), ' ', ct(current.companion, 'showPet')),
              h('label', null, h('input', { className: 'tt-check', type: 'checkbox', disabled: !current.walk && (reduced || !current.pet || !current.motion), checked: current.walk, onChange: e => choose({ ...state, walk: e.target.checked }) }), ' ', ct(current.companion, 'walk')),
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
          const accent = palette(current)?.accent[Number(value.scheme === 'dark')];
          return h('section', { className: 'tt-panel', style: { colorScheme: value.scheme, '--tt-gold': accent }, 'aria-label': t('title') }, h('style', null, css),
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
