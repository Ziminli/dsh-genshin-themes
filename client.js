window.__ModuleLoader__.load({
  id: '@lizimin/dsh-genshin-themes',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NATIONS = [{"id":"mondstadt","en":"Mondstadt","zh":"蒙德","subtitleEn":"Breeze & freedom","subtitleZh":"风与自由","brand":["#107A68","#107A68"],"base":["#F5F9F7","#111D1C"],"sidebar":["#EDF4F0","#152522"],"surface":["#FFFFFF","#1A2926"],"nested":["#EAF1ED","#22352F"],"border":["#D3E2DA","#40584E"]},{"id":"liyue","en":"Liyue","zh":"璃月","subtitleEn":"Stone & contracts","subtitleZh":"岩与契约","brand":["#936100","#936100"],"base":["#FAF7F1","#201B13"],"sidebar":["#F3ECE0","#2A2318"],"surface":["#FFFDFA","#2B251C"],"nested":["#F0E9DC","#372F22"],"border":["#E2D7C2","#5B4E38"]},{"id":"inazuma","en":"Inazuma","zh":"稻妻","subtitleEn":"Thunder & eternity","subtitleZh":"雷与永恒","brand":["#7952B3","#8060AB"],"base":["#F8F6FB","#191622"],"sidebar":["#F0EBF7","#211C2E"],"surface":["#FEFCFF","#272133"],"nested":["#ECE6F4","#322A42"],"border":["#DFD6EC","#534467"]},{"id":"sumeru","en":"Sumeru","zh":"须弥","subtitleEn":"Leaves & wisdom","subtitleZh":"草与智慧","brand":["#3C733A","#467C40"],"base":["#F6F9F2","#171E14"],"sidebar":["#ECF2E3","#202A1B"],"surface":["#FDFFF9","#253020"],"nested":["#E9EFDF","#303E28"],"border":["#D9E1CC","#4B5D3F"]},{"id":"fontaine","en":"Fontaine","zh":"枫丹","subtitleEn":"Water & justice","subtitleZh":"水与正义","brand":["#2468A5","#3574AC"],"base":["#F3F7FB","#121C29"],"sidebar":["#E9F0F8","#192638"],"surface":["#FCFDFF","#1E2D40"],"nested":["#E7EEF7","#273950"],"border":["#D2DEEC","#405874"]},{"id":"natlan","en":"Natlan","zh":"纳塔","subtitleEn":"Ember & resolve","subtitleZh":"火与意志","brand":["#B4452B","#B65436"],"base":["#FCF6F1","#231713"],"sidebar":["#F6EADF","#2E1F19"],"surface":["#FFFCF9","#35251E"],"nested":["#F1E5D8","#432F25"],"border":["#E8D6C6","#644936"]},{"id":"nod-krai","en":"Nod-Krai","zh":"挪德卡莱","subtitleEn":"Moonlight & tides","subtitleZh":"月光与潮汐","brand":["#535D99","#98DBD5"],"base":["#F5F6FE","#10142A"],"sidebar":["#E9EDFA","#171E38"],"surface":["#FDFDFF","#1F2845"],"nested":["#E5EAF8","#2B3554"],"border":["#CCD4EC","#485B7C"]},{"id":"snezhnaya","en":"Snezhnaya","zh":"至冬","subtitleEn":"Snow & stillness","subtitleZh":"冰与静谧","brand":["#3B6B8A","#477A96"],"base":["#F4F8FA","#141D24"],"sidebar":["#EBF1F5","#1C2832"],"surface":["#FCFEFF","#22303B"],"nested":["#E6EEF3","#2D3E4B"],"border":["#D5E1E8","#465E6E"]}];
    const ART = {"mondstadt":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/mondstadt-light.webp?v=c7d011281987f9bd","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/mondstadt-dark.webp?v=e5786d0bdb78b15e"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/mondstadt-light.webp?v=5b430181cf019a9e","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/mondstadt-dark.webp?v=53f630c493ed61af"},"classic":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/mondstadt-light.webp?v=b75f69867c2d5baf","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/mondstadt-dark.webp?v=4e1d68de03a80059"}},"liyue":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/liyue-light.webp?v=54f28c569daac178","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/liyue-dark.webp?v=f5f564609ca8474b"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/liyue-light.webp?v=e49d8a7e06ef53d4","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/liyue-dark.webp?v=2fd4d437dc5cdeaa"},"painted":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/liyue-light.webp?v=c24e1db92ad59cd1","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/liyue-dark.webp?v=463c83ba30bd9103"}},"inazuma":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/inazuma-light.webp?v=4ddfb402a1f4e9fe","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/inazuma-dark.webp?v=af229b3336868b27"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/inazuma-light.webp?v=26acc1fc8e47927f","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/inazuma-dark.webp?v=39bdbbde4f2cac98"},"classic":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/inazuma-light.webp?v=36d7de18546e1204","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/inazuma-dark.webp?v=67c93e53dc0b351c"}},"sumeru":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/sumeru-light.webp?v=9ea27d75cdbbd8a4","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/sumeru-dark.webp?v=1421ef4140a53f5a"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/sumeru-light.webp?v=33862986fde2acaf","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/sumeru-dark.webp?v=a635edc7f562c6a5"},"classic":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/sumeru-light.webp?v=4287a107fe78730c","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/sumeru-dark.webp?v=d9b1da6df92d8a3b"}},"fontaine":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/fontaine-light.webp?v=53e1f8c0aedcd498","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/fontaine-dark.webp?v=e6af16bc50993a88"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/fontaine-light.webp?v=de336534f736b6d0","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/fontaine-dark.webp?v=acd0f6d7312032d9"},"painted":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/fontaine-light.webp?v=c10309018f4a14d2","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/fontaine-dark.webp?v=d0a91e7b4fcf8925"}},"natlan":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/natlan-light.webp?v=de3939ecc19b24b7","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/natlan-dark.webp?v=776b647077d4253c"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/natlan-light.webp?v=40df6f5a36f4762e","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/natlan-dark.webp?v=1b96dd7b3b2dd458"},"painted":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/natlan-light.webp?v=7df79923955e0424","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/natlan-dark.webp?v=31a12bbd7e4a1a21"}},"nod-krai":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/nod-krai-light.webp?v=c751911d31e525bf","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/nod-krai-dark.webp?v=3e44fcf3a867eb3f"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/nod-krai-light.webp?v=60a474760fefeb31","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/nod-krai-dark.webp?v=ad2fd73f9c7fef71"},"classic":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/nod-krai-light.webp?v=418d2a35f90bc8ca","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/nod-krai-dark.webp?v=91e06f2cefde7c37"}},"snezhnaya":{"standard1":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/snezhnaya-light.webp?v=c18f584f4a86ad5e","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard1/snezhnaya-dark.webp?v=6c16d3988d668778"},"standard2":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/snezhnaya-light.webp?v=957e1c168d700d4a","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/standard2/snezhnaya-dark.webp?v=4d69819df1ec6d99"},"painted":{"light":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/snezhnaya-light.webp?v=ca371002a6c4bf92","dark":"plugins/@lizimin/dsh-genshin-themes/assets/backgrounds/painted/snezhnaya-dark.webp?v=4581f0b905e3d4df"}}};
    const css = ".tt-panel,.tt-compact{font:inherit;color:var(--dsw-alias-label-primary);color-scheme:inherit;min-width:0}\n.tt-page{flex:1 1 0;min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;background:var(--dsw-alias-bg-base);padding:0 clamp(14px,4%,52px) 64px}\n.tt-page .tt-panel{max-width:860px;margin-inline:auto;padding-top:28px;font-size:14px}\n.tt-panel{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding:16px 0}.tt-panel h3{margin:0;font-size:18px;font-weight:600}\n.tt-head,.tt-sections{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.tt-head{justify-content:space-between}.tt-head h1{margin:0;font-size:22px;font-weight:600}\n.tt-sections{border-bottom:1px solid var(--tt-line);padding-bottom:9px}.tt-sections .tt-button{border-color:transparent;background:transparent;font-size:13px}\n.tt-panel .tt-button:not(:disabled):hover{border-color:var(--tt-gold)}\n.tt-sections .tt-button[aria-pressed=true],.tt-pet-actions .tt-button[aria-pressed=true]{color:var(--tt-gold);border-color:var(--tt-line);background:var(--tt-tint);font-weight:600}\n.tt-muted{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.6;margin:0}\n.tt-controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.tt-select,.tt-button,.tt-file::file-selector-button{font:inherit;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;min-height:34px;padding:5px 10px;max-width:100%;color-scheme:inherit}.tt-select option,.tt-select optgroup{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1)}\n.tt-button,.tt-file::file-selector-button{cursor:pointer}.tt-select:focus-visible,.tt-button:focus-visible,.tt-quest:has(input:focus-visible),.tt-file:focus-visible{outline:2px solid var(--dsw-alias-label-secondary);outline-offset:2px}.tt-button:disabled{opacity:.5;cursor:default}\n.tt-compact{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px}.tt-compact .tt-select{font-size:12px;min-height:30px;padding:3px 6px;max-width:150px}.tt-compact label{display:flex;gap:6px;align-items:center}.tt-status{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary)}\n.tt-settings{display:grid;gap:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:14px;min-width:0;background:var(--dsw-alias-bg-layer-1)}.tt-settings legend{font-weight:600;padding:0 4px}.tt-preview{height:140px;width:100%;object-fit:cover;border-radius:8px;display:block;background:var(--dsw-alias-bg-layer-2)}.tt-file{font:inherit;font-size:12px;max-width:100%;color:inherit}.tt-range{accent-color:var(--dsw-alias-label-secondary);width:120px}.tt-check{accent-color:var(--dsw-alias-label-secondary)}\n.tt-inline-settings{flex-basis:100%;min-width:0}.tt-inline-settings summary{cursor:pointer;padding:3px 0;color:var(--dsw-alias-label-secondary);list-style-position:inside}.tt-inline-settings[open]{display:grid;gap:10px}.tt-inline-settings .tt-preview{max-width:360px}.tt-inline-settings .tt-settings{margin-top:10px}\n.tt-glass-sample img{pointer-events:none!important;user-select:none}\n.tt-scenes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:480px}\n.tt-chapter .tt-scenes{margin-top:12px}\n.tt-scenes .tt-button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:4px 4px 6px;font-size:13px;min-width:0;overflow-wrap:anywhere}\n.tt-scenes .tt-button img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:5px}\n.tt-scenes .tt-button[aria-pressed=true]{border-color:var(--tt-gold);background:var(--tt-tint);color:var(--tt-gold);font-weight:600}\n@container(max-width:300px){.tt-scenes{grid-template-columns:minmax(0,1fr)}.tt-scenes .tt-button{flex-direction:row;gap:8px;padding:4px}.tt-scenes .tt-button img{width:35%;max-width:80px}}\n.tt-pet{display:flex;align-items:center;gap:8px;max-width:100%;min-width:0}.tt-pet-portrait{width:70px;height:88px;padding:0;border:0;flex-shrink:0;cursor:pointer;background:transparent;border-radius:12px}.tt-pet-portrait:focus-visible{outline:2px solid var(--dsw-alias-label-secondary);outline-offset:2px}.tt-companions{margin-bottom:8px}.tt-companions .tt-quest{padding:7px 12px;font-size:13px}.tt-pet-info{display:grid;gap:5px;min-width:0}.tt-pet-info strong{font-size:12px;font-weight:600}.tt-pet-actions{display:flex;gap:6px;flex-wrap:wrap}.tt-pet-actions .tt-button{font-size:11px;min-height:26px;padding:2px 7px}.tt-bubble{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.5;max-width:230px;overflow-wrap:anywhere}\n.tt-panel,.tt-compact{container-type:inline-size;--tt-gold:light-dark(#85612e,#ebcd91);--tt-line:color-mix(in srgb,var(--tt-gold) 40%,transparent);--tt-tint:color-mix(in srgb,var(--tt-gold) 10%,var(--dsw-alias-bg-layer-1))}\n.tt-compact{width:100%;box-sizing:border-box}.tt-inline-settings{width:100%}.tt-inline-settings summary{color:var(--dsw-alias-label-primary);padding:7px;border-block:1px solid var(--tt-line)}.tt-scroll{max-height:38vh;overflow:auto;overscroll-behavior:contain;padding:5px}\n.tt-journal{display:grid;grid-template-columns:minmax(165px,32%) minmax(0,1fr);gap:14px;align-items:start}\n.tt-quests{display:grid;gap:4px;min-width:0;margin:0;border:none;padding:2px}.tt-quests legend{font-size:13px;letter-spacing:.07em;color:var(--tt-gold);padding:6px 0 10px;font-weight:600}\n.tt-quest{display:grid!important;grid-template-columns:14px 1fr auto;gap:11px!important;align-items:center;padding:10px 12px;background:var(--dsw-alias-bg-layer-1);border:1px solid transparent;border-inline-start:3px solid var(--dsw-alias-border-l2);font-size:14px;cursor:pointer;overflow-wrap:anywhere}\n.tt-quest:hover,.tt-quest:has(:checked){background:var(--tt-tint);border-color:var(--tt-line)}.tt-quest:has(:checked){border-inline-start-color:var(--tt-gold);font-weight:600}.tt-quest span:last-child{color:var(--tt-gold)}\n.tt-quest input{appearance:none;width:11px;height:11px;margin:0;transform:rotate(45deg);border:1px solid var(--tt-gold);border-radius:0;cursor:pointer}.tt-quest input:checked{background:var(--tt-gold);box-shadow:inset 0 0 0 2px var(--dsw-alias-bg-layer-1)}\n.tt-sheet{min-width:0;overflow:hidden;border:1px solid var(--tt-line);background:linear-gradient(150deg,var(--tt-tint),var(--dsw-alias-bg-layer-1));border-radius:4px}.tt-panorama{display:block;width:100%;height:clamp(145px,31cqw,275px);object-fit:cover;border-bottom:2px solid var(--tt-line)}.tt-chapter{padding:16px}.tt-chapter h3{margin:0 0 4px;color:var(--tt-gold);font:600 21px Georgia,serif}.tt-sheet .tt-pet{border-top:1px solid var(--tt-line);padding:10px}.tt-sheet .tt-pet-portrait{width:103px;height:152px}.tt-pet-actions .tt-button,.tt-settings{border-color:var(--tt-line)}.tt-pet-actions .tt-button{border-radius:16px;padding:4px 10px;font-size:12px}.tt-pet-info strong,.tt-settings legend{color:var(--tt-gold)}\n.tt-pet{box-sizing:border-box;gap:20px;border:1px solid var(--tt-line);border-radius:16px;background:linear-gradient(135deg,var(--tt-tint),var(--dsw-alias-bg-layer-1));padding:16px}\n.tt-pet .tt-pet-portrait{width:min(160px,100%);height:auto;aspect-ratio:160/188}.tt-pet .tt-portrait{display:block;width:100%;height:auto}\n.tt-pet-info{gap:12px}.tt-pet-info strong{font-size:14px}.tt-pet-actions .tt-button{min-height:32px}\n@container(max-width:490px){.tt-pet{flex-direction:column;gap:10px}.tt-pet-info{text-align:center}.tt-pet-actions{justify-content:center}}\n@media(forced-colors:active){.tt-panel .tt-button[aria-pressed=true]{outline:2px solid Highlight;outline-offset:-3px}}\n@media(prefers-reduced-motion:reduce){.tt-pet *{animation:none!important}}\n@container(max-width:540px){.tt-journal{grid-template-columns:minmax(0,1fr)}.tt-quests{grid-template-columns:repeat(2,minmax(0,1fr))}.tt-quest{padding:7px;font-size:12px;gap:5px!important}.tt-sheet .tt-pet-portrait{width:74px;height:110px}}\n@container(max-width:300px){.tt-quests{grid-template-columns:1fr}.tt-pet{flex-wrap:wrap}}\n";
    // Real cutout animation and matching static poses; no timers to advance frames.
// `motions[companion][pose|-still]` points at a local package asset.
const motions = {"ayaka":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/idle.webp?v=6f38c6f758d1ce40","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/idle-still.webp?v=3ffd5593762d6a2d","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/tea.webp?v=5a37dc2f43fd47c7","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/tea-still.webp?v=73a404bd08c0a7e0","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/sleep.webp?v=f2fcbdba1a14fbe4","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/sleep-still.webp?v=cfac700488ceccd6","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/walk.webp?v=658c6690542ebf53","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/walk-still.webp?v=286795045e362b43","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/walk-right.webp?v=efe42abcee285840","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/walk-right-still.webp?v=c9f9c48798a91b30","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/held.webp?v=0c0d000ad504db4a","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/held-still.webp?v=0aeaceaf8c5ab07a","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/wave.webp?v=cc22b7f6c67480e9","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/wave-still.webp?v=99725e371b071c81","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/working.webp?v=1f39a1e025eed3c0","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/working-still.webp?v=03de0ce6d936d696","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/waiting.webp?v=febb5e0cbdfc9e61","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/waiting-still.webp?v=1ac3d53f1798fca5","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/done.webp?v=7073cd103f0492ed","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/done-still.webp?v=b19352865e4e59b7","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/error.webp?v=23b40b674fc19499","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/error-still.webp?v=b7904f5d326db271","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/command1.webp?v=77946e6cbfad022e","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/command1-still.webp?v=b101ac0c5edc96b6","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/command2.webp?v=0184516df4b4465e","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/command2-still.webp?v=c4cf761fcc8dcd08","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/command3.webp?v=31161b3b4fc88cd0","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ayaka/command3-still.webp?v=e4d704933d83ddc2"},"zhongli":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/idle.webp?v=5ce744926060651a","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/idle-still.webp?v=3914134c736e7b26","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/tea.webp?v=c820b36520ed0c43","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/tea-still.webp?v=06d37a9bb10dc6f4","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/sleep.webp?v=07dd481f75165fa7","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/sleep-still.webp?v=224b8c51e6e0c435","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/walk.webp?v=f520c8b743c2170c","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/walk-still.webp?v=6f17e46da4931914","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/walk-right.webp?v=b17229fdadd991cc","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/walk-right-still.webp?v=99d092093577d275","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/held.webp?v=2e10a4d1e5c8a0c1","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/held-still.webp?v=2fb86f6da196a87c","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/wave.webp?v=b0cf843f19d1e045","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/wave-still.webp?v=414b1ce95d247d3a","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/working.webp?v=20ef46a1196ba666","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/working-still.webp?v=08cea927a41a8b5b","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/waiting.webp?v=1a1223b4a93691da","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/waiting-still.webp?v=bc7018b4fdf9dd9b","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/done.webp?v=8b2de61fcd6630ed","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/done-still.webp?v=6bc9bcb9412b0d5f","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/error.webp?v=393e8f802b915b6e","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/error-still.webp?v=9b42b66241b7136a","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/command1.webp?v=fd0164a04497ed37","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/command1-still.webp?v=b9c79101d744b4b5","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/command2.webp?v=df0ef05cbfe5816b","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/command2-still.webp?v=09072b802465cbb7","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/command3.webp?v=58e449d5de6d8a0c","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/zhongli/command3-still.webp?v=7df592201686982f"},"xiao":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/idle.webp?v=9da9b89fc8e2740d","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/idle-still.webp?v=239210f1da696db2","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/tea.webp?v=fa3f743a8fedce92","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/tea-still.webp?v=eef026b7fa724f09","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/sleep.webp?v=3244debb846950a5","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/sleep-still.webp?v=c840677d5048b185","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/walk.webp?v=3baafa3e950a9bdf","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/walk-still.webp?v=758ad1ed589d9565","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/walk-right.webp?v=d36f7b64dd5c7ba9","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/walk-right-still.webp?v=1cbf4caeac319016","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/held.webp?v=ec7eb0487c8c466c","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/held-still.webp?v=c8e9f9868ffd7594","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/wave.webp?v=5cdd66c6907b72d4","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/wave-still.webp?v=c69216f45fb78488","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/working.webp?v=b08092778ef9ddc8","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/working-still.webp?v=c850a6e82769e591","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/waiting.webp?v=a4c1c51e00964e44","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/waiting-still.webp?v=b4d80aa220cc2177","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/done.webp?v=1038b5d45add3873","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/done-still.webp?v=aa064e0d7a746f1e","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/error.webp?v=0b3ce88fb7e6a7fe","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/error-still.webp?v=7cd755e4b0fbea1d","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/command1.webp?v=b8a9485c6e0ee400","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/command1-still.webp?v=8d1f2d5003ff99d9","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/command2.webp?v=4a42896f438fbf33","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/command2-still.webp?v=c56bafacd1d18889","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/command3.webp?v=5a13a46866b9ce68","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/xiao/command3-still.webp?v=72f9066b472ac0b1"},"venti":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/idle.webp?v=0131730988967c7e","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/idle-still.webp?v=fdfc4c6dea7a4c31","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/tea.webp?v=e9da1146cc4f6ac4","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/tea-still.webp?v=7f70b9ccc154fa69","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/sleep.webp?v=53296a46fcf1f31b","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/sleep-still.webp?v=1a7ef6a98f762265","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/walk.webp?v=acc96932c8399d4a","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/walk-still.webp?v=0ddfe24cc92f0907","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/walk-right.webp?v=f973f6fb6f48053c","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/walk-right-still.webp?v=2693fe0365f2dfb7","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/held.webp?v=f63c60b2968e4e6a","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/held-still.webp?v=54d473b3d81f55e4","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/wave.webp?v=842b0b9a6feaa6ac","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/wave-still.webp?v=c847a980dc5f11bf","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/working.webp?v=2ec80e99d68d1fb7","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/working-still.webp?v=63da188f9ee1ec38","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/waiting.webp?v=3f64661acb74b0d5","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/waiting-still.webp?v=2ba7eb56a9d7aded","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/done.webp?v=2570c73321a01c6c","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/done-still.webp?v=48764347e88717bf","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/error.webp?v=1d968fb2107ae2e7","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/error-still.webp?v=175ec6c3d8c865aa","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/command1.webp?v=db8899ff273242ef","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/command1-still.webp?v=40afb6c22c268532","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/command2.webp?v=43be46311e9a62c0","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/command2-still.webp?v=cc7273c23e88b0a0","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/command3.webp?v=f87e155f8629f6b2","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/venti/command3-still.webp?v=260dec82a4d1dfea"},"aether":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/idle.webp?v=69dfebdae32f36f1","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/idle-still.webp?v=265f909906385751","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/tea.webp?v=4e38caaea9c4bf1c","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/tea-still.webp?v=c069c86ad2395301","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/sleep.webp?v=85153f4e31d0280c","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/sleep-still.webp?v=ef2f1a39aaef0648","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/walk.webp?v=6cd8a35f638d02fe","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/walk-still.webp?v=3038839c451de9d0","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/walk-right.webp?v=a31e5ead9a4043b7","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/walk-right-still.webp?v=e426cff62c49a02d","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/held.webp?v=619e6c61a22c1afb","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/held-still.webp?v=a1e34222b6571bbf","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/wave.webp?v=87c138ce4d8961f2","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/wave-still.webp?v=9354e7fd04d29f5b","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/working.webp?v=2b2b2cbef17fd1a0","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/working-still.webp?v=5c5922b7b87a96c2","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/waiting.webp?v=f36f84266baea244","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/waiting-still.webp?v=915329ec73f397b3","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/done.webp?v=13a9a23293befc4e","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/done-still.webp?v=0b82be0c5fb25dda","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/error.webp?v=fe220796885a9703","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/error-still.webp?v=4bdcbda9ce22ff26","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/command1.webp?v=fa5220fc5ff9ca22","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/command1-still.webp?v=da22b746f00c3297","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/command2.webp?v=9f941a008de99aac","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/command2-still.webp?v=1d845369337c979b","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/command3.webp?v=e49ae21c9b3c9904","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/aether/command3-still.webp?v=989ea67a0e446598"},"lumine":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/idle.webp?v=c671d1f41589bb66","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/idle-still.webp?v=c6a7371e3bbd0ead","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/tea.webp?v=ee8618ca89c98d9b","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/tea-still.webp?v=b8a23ad1807dbb9a","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/sleep.webp?v=7a33a44f55ce5a6e","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/sleep-still.webp?v=91b36d31fa18b039","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/walk.webp?v=c04d732f1ab612e6","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/walk-still.webp?v=c52064be2ddf9ff9","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/walk-right.webp?v=a0fe66b06cf7e049","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/walk-right-still.webp?v=9e87dfab526f1033","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/held.webp?v=459936e470946076","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/held-still.webp?v=2a8d26b5354d0e05","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/wave.webp?v=ec725514ba53a64f","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/wave-still.webp?v=1a6c83d825d01a43","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/working.webp?v=fce222fe1e11721e","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/working-still.webp?v=bd804b6b444cfdde","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/waiting.webp?v=56cbf124dc48d40d","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/waiting-still.webp?v=97b22249a0ff075e","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/done.webp?v=317ecb45826d2ea5","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/done-still.webp?v=bcc81a2add77f1fa","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/error.webp?v=0fa8e9604cad4025","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/error-still.webp?v=221ecf895504dbf2","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/command1.webp?v=71f8cf430b937e56","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/command1-still.webp?v=efd7cc25cd2fc900","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/command2.webp?v=0573c3352603a0f8","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/command2-still.webp?v=9f08e5c364a0b527","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/command3.webp?v=da70ce2acf508aad","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/lumine/command3-still.webp?v=15a1d56cd7449145"},"raiden":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/idle.webp?v=49ecaa64d0238cee","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/idle-still.webp?v=fd56a95a0c613655","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/tea.webp?v=8f421db5da209e48","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/tea-still.webp?v=245978042bacb495","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/sleep.webp?v=b01f7e2eea8eb4af","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/sleep-still.webp?v=d94c9e972e5429c7","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/walk.webp?v=c4f164c00614eff4","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/walk-still.webp?v=73fc68a6acbdac3c","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/walk-right.webp?v=0ccca7c06a790a26","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/walk-right-still.webp?v=a79dc2d84edfcc75","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/held.webp?v=f045d185ba1120cb","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/held-still.webp?v=049f31fe2989e238","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/wave.webp?v=8bc8cba8e2763470","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/wave-still.webp?v=98b8ffc6e20d4e29","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/working.webp?v=0ccd3484cf01ef26","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/working-still.webp?v=68f3b6c68c179ba5","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/waiting.webp?v=3c569f1157d9b8fa","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/waiting-still.webp?v=cb327917f2a069ae","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/done.webp?v=aed375c95dda638a","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/done-still.webp?v=765d18c0dc1fab84","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/error.webp?v=8fff751159697c31","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/error-still.webp?v=2af528a79d3f3f8d","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/command1.webp?v=e92cfa49201ad877","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/command1-still.webp?v=4f1d0d1fb24bbcdd","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/command2.webp?v=bf66bb85ec4fafbd","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/command2-still.webp?v=2cc943026ef3fc0f","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/command3.webp?v=b22a3eced0a7ce53","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/raiden/command3-still.webp?v=6bde1f070a5a8a39"},"ganyu":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/idle.webp?v=b403cd005b1b95d0","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/idle-still.webp?v=357bb56cfd208165","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/tea.webp?v=1e3694bebc5b380f","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/tea-still.webp?v=46bf3186ec35e4d5","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/sleep.webp?v=b507ede90925b0c3","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/sleep-still.webp?v=958625c7c5f9844c","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/walk.webp?v=30ddd6d4aa428fb6","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/walk-still.webp?v=b438a15827bf1e81","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/walk-right.webp?v=d5985754b6000f9a","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/walk-right-still.webp?v=bf6c1c78bcd71e7d","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/held.webp?v=c5472bab750c9312","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/held-still.webp?v=37f47ab7581bf274","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/wave.webp?v=974f01783345c16b","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/wave-still.webp?v=769215ce40ae7a47","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/working.webp?v=ae22f56df1342bc4","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/working-still.webp?v=fbbd07d82620798e","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/waiting.webp?v=5c482cfd6ee13f5d","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/waiting-still.webp?v=574cfca12bb97fe0","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/done.webp?v=f0dd910c6c60c557","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/done-still.webp?v=e9890ba2dff94b55","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/error.webp?v=c0846307235e163c","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/error-still.webp?v=ae9eb59b70526176","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/command1.webp?v=b61e88b3b9da7adb","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/command1-still.webp?v=8b4e529411b4e35c","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/command2.webp?v=a957ba2966eec1bd","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/command2-still.webp?v=f47351d756280e9c","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/command3.webp?v=1cbd6e4c9c13b985","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/ganyu/command3-still.webp?v=045f088e7174ad9e"},"diluc":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/idle.webp?v=3c66eef5034896b3","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/idle-still.webp?v=4c6369fc8163df0a","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/tea.webp?v=6b9cc90ee69ecf01","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/tea-still.webp?v=78af9bad20ff2399","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/sleep.webp?v=e8780281b323a89a","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/sleep-still.webp?v=9ee07322deabb94c","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/walk.webp?v=2bf58e24948479e5","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/walk-still.webp?v=3956bcdb28da2300","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/walk-right.webp?v=db00eb65fce919f7","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/walk-right-still.webp?v=c26989799e3d7f34","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/held.webp?v=eb7daea196550ff4","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/held-still.webp?v=b7fe807114080c78","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/wave.webp?v=a79d3bd1e3c7d298","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/wave-still.webp?v=c94c4341247b13d2","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/working.webp?v=6818f651ad7b21ee","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/working-still.webp?v=39b76010748cd39c","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/waiting.webp?v=e2a7d6f19e1f93ff","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/waiting-still.webp?v=81891ba437223759","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/done.webp?v=bde28b3e8b5dc1c5","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/done-still.webp?v=e285695dc6fd07d7","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/error.webp?v=c54f1e64d824b804","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/error-still.webp?v=32ea145f661cf0ea","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/command1.webp?v=9b435ce12c4ec2ce","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/command1-still.webp?v=2a801c036358f92a","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/command2.webp?v=a2f51ecfea7ebea9","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/command2-still.webp?v=232e40152a30407c","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/command3.webp?v=36a45825ff209e93","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/diluc/command3-still.webp?v=a52eb8fa59209f2a"},"paimon":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/idle.webp?v=14483abfcf94cf5a","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/idle-still.webp?v=1d09e86878166ec3","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/tea.webp?v=446e60bf3e64260b","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/tea-still.webp?v=3fbddee80022b255","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/sleep.webp?v=f886813a9ae7b769","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/sleep-still.webp?v=7b5914bf2e0c76ce","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/walk.webp?v=305525fb0470d37c","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/walk-still.webp?v=6cd0f079225efec3","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/walk-right.webp?v=65c9cbf10da0c34f","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/walk-right-still.webp?v=741a4c8a59812d4b","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/held.webp?v=8714fd5f6094b696","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/held-still.webp?v=6346f3f465a1c429","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/wave.webp?v=efa8166ca99a3dc4","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/wave-still.webp?v=3a9739cef40cf3f9","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/working.webp?v=292a735e608b40c2","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/working-still.webp?v=8f5b3ba0db507008","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/waiting.webp?v=dc8aa470e02d416f","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/waiting-still.webp?v=9ee1dbd596818d3f","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/done.webp?v=77185c21a11fbfaf","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/done-still.webp?v=03305fb00fe511d9","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/error.webp?v=26e480e92aba7a74","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/error-still.webp?v=86ff93fc5dda0ec4","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/command1.webp?v=a395aedd3d24d564","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/command1-still.webp?v=97ec309fbacf0e7a","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/command2.webp?v=e18aea3d0c42164e","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/command2-still.webp?v=65ec270c4a21803e","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/command3.webp?v=da16242608e4cc56","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/paimon/command3-still.webp?v=c06ee81e160b2fd7"},"klee":{"idle":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/idle.webp?v=2f38ae99cf1e32cd","idle-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/idle-still.webp?v=9cab2b27af76939b","tea":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/tea.webp?v=5f30baa9fb6382c9","tea-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/tea-still.webp?v=301eafbc9b140d23","sleep":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/sleep.webp?v=63f372e003e79aa4","sleep-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/sleep-still.webp?v=92999d8ec5c85792","walk":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/walk.webp?v=2e5a34e4d2109aa2","walk-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/walk-still.webp?v=ecfe07f242a03cfd","walk-right":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/walk-right.webp?v=62e597ce70fd30bd","walk-right-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/walk-right-still.webp?v=15d5f79188cf0891","held":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/held.webp?v=50b2461126cd8e65","held-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/held-still.webp?v=a2feff5d251ddefe","wave":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/wave.webp?v=5d4cb2d9b07c3903","wave-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/wave-still.webp?v=05d943875a75ba31","working":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/working.webp?v=bdc8ffdc0f15d0aa","working-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/working-still.webp?v=8e4406be64abc634","waiting":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/waiting.webp?v=a0ec6e9fac8f750c","waiting-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/waiting-still.webp?v=0a8011fa18585403","done":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/done.webp?v=7fc820d432584dd1","done-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/done-still.webp?v=b34f5942f47af97d","error":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/error.webp?v=e4e01be927a57282","error-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/error-still.webp?v=805164d7cccdf6f5","command1":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/command1.webp?v=318fc6acbd1facf3","command1-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/command1-still.webp?v=70fe58bd221eca4f","command2":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/command2.webp?v=0c2b7af18bb6b5be","command2-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/command2-still.webp?v=7b38f4e8a3ed711e","command3":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/command3.webp?v=7b05c5ce715c3c45","command3-still":"plugins/@lizimin/dsh-genshin-themes/assets/motions/klee/command3-still.webp?v=28e06c3da0955c2f"}};
const characters = Object.keys(motions);

const sipMs = 5600;
function useReducedMotion() {
  const media = React.useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)'), []);
  return React.useSyncExternalStore(React.useCallback(fn => {
    media.addEventListener('change', fn);
    return () => media.removeEventListener('change', fn);
  }, [media]), () => media.matches);
}
function motionKey(character, mood, animate, right) {
  const pose = mood === 'walk' && right ? 'walk-right' : mood;
  return pose + (animate ? '' : '-still');
}
// Identical WebP URLs can share a playback clock in Chromium. Give each
// summon and nod its own clock, including replays from the preview buttons.
let playback = 0;
function motionSource(character, key) {
  const url = motions[character][key] ?? motions.zhongli[key];
  return /^(done|command[123])$/.test(key) ? `${url}&play=${++playback}` : url;
}
function CompanionArt({ character, mood, animate, right = false }) {
  const key = motionKey(character, mood, animate, right);
  const src = React.useMemo(() => motionSource(character, key), [character, key]);
  return h('img', { key, className: 'tt-portrait', src, alt: '', draggable: false,
    width: 160, height: 188, 'aria-hidden': true, 'data-mood': mood, 'data-companion': character });
}

    const NS = 'teyvat-themes';
    const SOURCE = '@lizimin/dsh-genshin-themes';
    const KEY = 'dsh.teyvat-themes.view.v1';
    const IMAGE_KEY = 'dsh.teyvat-themes.image.v1';
        function glassPreset(name) {
      const zone = (transparency, blur) => ({ transparency, blur });
      if (name === 'clear') return {
        main: zone(100, 0), left: zone(60, 25), right: zone(52, 28), header: zone(42, 20),
        composer: zone(36, 28), settings: zone(32, 20), messages: zone(30, 8),
      };
      if (name === 'focus') return {
        main: zone(38, 5), left: zone(10, 12), right: zone(8, 14), header: zone(8, 8),
        composer: zone(6, 10), settings: zone(8, 8), messages: zone(8, 3),
      };
      return {
        main: zone(90, 0), left: zone(34, 18), right: zone(28, 20), header: zone(24, 14),
        composer: zone(25, 20), settings: zone(20, 16), messages: zone(20, 5),
      };
    }
    function normalizeGlass(value) {
      const result = glassPreset('balanced');
      const clamp = (raw, max, fallback) => Number.isFinite(raw) ? Math.max(0, Math.min(max, Math.round(raw))) : fallback;
      // Carry explicit old choices forward. The former 10% default obscured photos.
      if (!value?.glass && Number.isFinite(value?.strength) && value.strength !== 10) {
        result.main.transparency = clamp(value.strength, 100, 90);
        result.left.transparency = result.right.transparency = result.main.transparency;
      }
      for (const [name, zone] of Object.entries(result)) {
        const saved = value?.glass?.[name];
        // v1.5 stored one shared side. Copy its fields without coupling the new objects.
        const shared = name === 'left' || name === 'right' ? value?.glass?.side : undefined;
        zone.transparency = clamp(saved?.transparency, 100, clamp(shared?.transparency, 100, zone.transparency));
        zone.blur = clamp(saved?.blur, 60, clamp(shared?.blur, 60, zone.blur));
      }
      return result;
    }

    // DSH 0.3.0-rc.3: AppFrame, SidebarRoot, ConversationMainPanel and ChatView.
    // Use backgrounds and inert pseudo-elements, never change opacity or apply
    // filters to a container with interactive children (notably caption buttons).
    const frame = 'div:has(> [data-rightbar-col]):has(> [data-shell-overlay])';
    const center = `${frame} > div:has(+ [data-rightbar-col])`;
    const leftColumn = `${frame} > div:has(+ div + [data-rightbar-col])`;
    const dock = `${frame} > [data-rightbar-col] [data-sidebar-right-open]`;
    const rightPane = `${dock} [data-dockkit-host="dock"] > [data-dockkit-pane]`;
    const emptyPane = `${dock} [data-dockkit-empty]`;
    const wallpaperMedia = '@media screen and (forced-colors: none) and (not (prefers-reduced-transparency: reduce))';
    function pictureCSS(source) {
      // Never pass the image through a CSS custom property. A valid 2 MiB
      // photo expands to ~2.8M characters, beyond Chromium's var() limit.
      // One literal URL shared by the inert layers; no reparse on slider input.
      return `${wallpaperMedia} {
        ${frame}::after, ${leftColumn}::before, ${rightPane}::before, ${emptyPane}::before {
          background-image: url("${source}");
          background-position: center; background-size: cover;
          background-repeat: no-repeat; background-attachment: fixed;
        }
      }`;
    }
    const glassBlur = zone => zone.blur && zone.transparency ? `blur(${zone.blur}px)` : 'none';
    function glassCSS(glass) {
      const { main, left, right, header, composer, settings, messages } = glass;
      const tint = (zone, token = 'alias-bg-base') => `color-mix(in srgb, var(--dsw-${token}) ${100 - zone.transparency}%, transparent)`;
      const pane = (zone, token) => `background: ${tint(zone, token)}; backdrop-filter: ${glassBlur(zone)};`;
      const image = zone => `
        content: ''; position: absolute; inset: 0; pointer-events: none;
        opacity: ${zone.transparency / 100}; filter: ${glassBlur(zone)}; clip-path: inset(0);`;
      // TabLayout paints the child section, not its grid cell. Keep fixed floats,
      // split dividers, flash ::after and the sidebar's slide transform intact.
      const chat = `${center} [data-phase]:has(header > [data-conversation-header-leading])`;
      const body = `${chat} [data-conversation-content][data-conversation-variant="main"]`;
      return `${wallpaperMedia} {
        ${frame} { isolation: isolate; background: var(--dsw-alias-bg-base); }
        ${frame}::after { ${image(main)} z-index: -2; }
        ${center}, ${chat} { background: transparent; }
        ${center} > [data-global-panel]:not(:has(.tt-page)) { background: var(--dsw-alias-bg-base); }
        ${center} > [data-global-panel]:has(.tt-page), ${center} .tt-page { background: transparent; }
        ${center} .tt-page { padding-block-start: 18px; }
        ${center} .tt-page .tt-panel {
          background: color-mix(in srgb, var(--dsw-alias-bg-base) 93%, transparent);
          border: 1px solid var(--dsw-alias-border-l2); border-radius: 18px;
          padding: clamp(12px, 3%, 28px); box-sizing: border-box;
        }
        ${leftColumn}:not([data-sidebar-drawer] > *),
        ${rightPane}, ${emptyPane} { position: relative; }
        ${leftColumn}, ${rightPane}, ${emptyPane} {
          background: var(--dsw-specific-sidebar-fill); isolation: isolate;
        }
        ${leftColumn} { --tt-row-fill: ${100 - left.transparency}%; }
        ${leftColumn}::before { ${image(left)} z-index: -1; }
        ${leftColumn} div:has(> [data-window-drag]):not(:has(> header)) { background: transparent; }
        ${rightPane}::before, ${emptyPane}::before {
          ${image(right)} z-index: -1;
        }
        ${rightPane} [data-files-page] [data-files-navigator],
        ${rightPane} [data-files-navigator-mode="fill"],
        ${rightPane} [data-files-navigator-mode="push"] { background: transparent; }
        ${rightPane} [data-changes-review] { background-color: var(--dsw-alias-bg-base); }
        ${center} [data-session-panel] { ${pane(right, 'alias-bg-layer-1')} }
        ${chat} header[data-window-drag]:has(> [data-conversation-header-leading]) {
          ${pane(header)} --dsw-alias-label-tertiary: var(--dsw-alias-label-primary);
        }
        ${body}[data-content-phase="hero"] [data-composer-seat] {
          text-shadow: 0 0 3px var(--dsw-alias-bg-base), 0 1px 6px var(--dsw-alias-bg-base);
          --dsw-alias-label-secondary: var(--dsw-alias-label-primary);
        }
        ${body}[data-content-phase="active"] [data-composer-seat]:has([data-composer-card]) {
          background: linear-gradient(transparent 85%, ${tint(composer)} 100%);
        }
        ${body} [data-composer-card] {
          ${pane(composer, 'specific-input-major')} text-shadow: none;
          --dsw-alias-label-secondary: var(--dsw-alias-label-primary);
          --dsw-alias-label-tertiary: var(--dsw-alias-label-primary);
        }
        [data-shortcut-modal="settings"] { ${pane(settings, 'alias-bg-layer-2')} }
        ${body} [data-chat-flow]:not([data-step-process-content]):not([data-chat-flow] *) {
          ${pane(messages)} border-radius: 16px;
          box-shadow: 0 0 0 10px ${tint(messages)};
          --dsw-alias-label-secondary: var(--dsw-alias-label-primary);
        }
        ${body} [data-message-bubble][data-text-interaction-source] {
          background: ${tint(messages, 'specific-bubble')};
        }
      }`;
    }
    function Wallpaper({ source, glass }) {
      // One validated data URL, kept in its own stylesheet across range input events.
      const picture = React.useMemo(() => pictureCSS(source), [source]);
      return h(React.Fragment, null, h('style', { 'data-teyvat': 'picture' }, picture),
        h('style', { 'data-teyvat': 'glass' }, glassCSS(glass)));
    }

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
                const glassZones = [
          ['main', 'glassMain', 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 16l6-6 6 6 3-3 3 3M16 8h.1'],
          ['left', 'glassLeft', 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM9 4v16M6 8v8'],
          ['right', 'glassRight', 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM15 4v16M18 8v8'],
          ['header', 'glassHeader', 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 10h18M6 7h.1M9 7h.1'],
          ['composer', 'glassComposer', 'M13 5H6Q3 5 3 8v10q0 2 2 2h11q3 0 3-3v-5M9 15l1-4 8-8 3 3-8 8-4 1ZM16 5l3 3'],
          ['settings', 'glassSettings', 'M3 7h3m5 0h10M3 17h10m5 0h3M6 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M13 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0'],
          ['messages', 'glassMessages', 'M6 4h12q3 0 3 3v8q0 3-3 3h-8l-5 3v-3q-2 0-2-3V7q0-3 3-3ZM8 9h8M8 13h5'],
        ];

        const glassControlCss = `
          .tt-glass{container-type:inline-size;min-width:0;--tt-glass-accent:var(--tt-gold,var(--dsw-alias-brand-primary))}
          .tt-glass-sample{border-radius:14px;display:grid;isolation:isolate;position:relative;overflow:hidden;background:var(--dsw-alias-bg-base);min-height:120px;margin-bottom:12px;border:1px solid var(--tt-line)}
          .tt-glass-sample img{position:absolute;inset:0;object-fit:cover;width:100%;height:100%;z-index:-1}
          .tt-glass-sample span{place-self:center;padding:10px 18px;border-radius:12px;font-size:13px;font-weight:600}
          .tt-glass-restricted{display:none}
          @media (prefers-reduced-transparency:reduce),(forced-colors:active){.tt-glass-sample,.tt-glass-hint{display:none}.tt-glass-restricted{display:block}.tt-glass .tt-glass-card{backdrop-filter:none;background:var(--dsw-alias-bg-layer-2)}}
          .tt-glass-actions{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:12px}
          .tt-glass-actions .tt-button{font-size:13px;min-height:32px;border-radius:18px;padding:4px 13px;background:transparent}
          .tt-glass-actions .tt-button:hover{background:var(--dsw-alias-bg-layer-2)}
          .tt-glass-actions .tt-button[aria-pressed=true]{border-color:var(--tt-glass-accent);background:color-mix(in srgb,var(--tt-glass-accent) 12%,transparent);font-weight:600}
          .tt-glass-actions .tt-glass-reset{display:inline-flex;align-items:center;gap:5px;margin-inline-start:auto;border-color:transparent}
          .tt-glass-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
          .tt-glass-card:first-child{grid-column:1/-1}
          .tt-glass-card:focus-within{border-color:var(--tt-glass-accent)}
          .tt-glass-card{display:grid;min-width:0;gap:4px;padding:14px 16px 12px;border-radius:16px;border:1px solid var(--dsw-alias-border-l2);background:linear-gradient(125deg,color-mix(in srgb,var(--dsw-alias-bg-layer-2) 78%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-1) 52%,transparent));backdrop-filter:blur(14px)}
          .tt-glass-title{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;margin-bottom:5px;overflow-wrap:anywhere}
          .tt-glass-title svg{flex:none;color:var(--tt-glass-accent)}
          .tt-glass-row{display:grid;align-items:center;grid-template-columns:minmax(0,max-content) minmax(0,1fr) 4.8ch;column-gap:10px;font-size:12px;color:var(--dsw-alias-label-secondary)}
          .tt-glass-row label{min-width:4em;overflow-wrap:anywhere;cursor:pointer}
          @container (min-width:261px){
            .tt-glass-card{grid-template-columns:max-content minmax(0,1fr) 4.8ch;column-gap:10px;font-size:12px}
            .tt-glass-title,.tt-glass-row{grid-column:1/-1}
            .tt-glass-row{grid-template-columns:subgrid}
          }
          .tt-glass-row output{text-align:end;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}
          .tt-glass-range{width:100%;min-width:0;cursor:pointer;accent-color:var(--tt-glass-accent);height:26px;margin:0;padding:0;border:none}
          .tt-glass-range:focus-visible{outline:2px solid var(--tt-glass-accent);outline-offset:2px;border-radius:5px}
          @media not (forced-colors:active){
            .tt-glass-range{appearance:none;background:linear-gradient(to right,var(--tt-glass-accent) var(--fill),color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent) var(--fill)) center / 100% 3px no-repeat}
            .tt-glass-range::-webkit-slider-thumb{appearance:none;width:13px;height:13px;border-radius:50%;background:var(--tt-glass-accent);border:2px solid var(--dsw-alias-bg-layer-1);box-shadow:0 0 0 1px var(--tt-glass-accent)}
            .tt-glass-range::-moz-range-thumb{width:9px;height:9px;border-radius:50%;background:var(--tt-glass-accent);border:2px solid var(--dsw-alias-bg-layer-1);box-shadow:0 0 0 1px var(--tt-glass-accent)}
          }
          @container (min-width:531px){
            .tt-glass-card:first-child{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}
            .tt-glass-card:first-child .tt-glass-row{grid-column:auto;grid-template-columns:max-content minmax(0,1fr) 4.8ch}
          }
          @container (max-width:530px){.tt-glass-grid{grid-template-columns:minmax(0,1fr)}}
          @container (max-width:260px){.tt-glass-row{grid-template-columns:1fr auto}.tt-glass-range{grid-column:1/-1;grid-row:2}}
        `;

        function GlassControls({ value }) {
          const prefix = React.useId();
          const glass = value.state.glass;
          const [selected, setSelected] = React.useState('main');
          const zone = glass[selected];
          const source = sourceFor(value.state);
          const sidebar = selected === 'left' || selected === 'right';
          const preview = sidebar ? zone : glass.main;
          const warn = glassZones.some(([key]) => key !== 'main' && glass[key].transparency > 50);
          const previewTitle = t(glassZones.find(([key]) => key === selected)[1]);
          const icon = (d, size = 18) => h('svg', {
            width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
            strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
          }, h('path', { d }));

          function presetButton([name, label]) {
            const preset = glassPreset(name);
            const active = glassZones.every(([key]) => glass[key].transparency === preset[key].transparency && glass[key].blur === preset[key].blur);
            return h('button', { key: name, className: 'tt-button', type: 'button', 'aria-pressed': active,
              onClick: () => { setSelected('main'); choose({ ...state, glass: preset }); } }, t(label));
          }

          function card([key, titleKey, path]) {
            const title = t(titleKey);
            function slider(field, labelKey, max, unit) {
              const id = prefix + '-' + key + '-' + field;
              const label = t(labelKey);
              const amount = glass[key][field];
              return h('div', { className: 'tt-glass-row' },
                h('label', { htmlFor: id }, label),
                h('input', { id, type: 'range', className: 'tt-glass-range', min: 0, max, step: 1, value: amount,
                  'aria-label': title + ' · ' + label, 'aria-valuetext': amount + unit,
                  onFocus: () => setSelected(key), onPointerDown: () => setSelected(key),
                  style: { '--fill': (amount / max * 100) + '%' },
                  onChange: e => choose({ ...state, glass: { ...state.glass,
                    [key]: { ...state.glass[key], [field]: e.currentTarget.valueAsNumber } } }) }),
                h('output', { htmlFor: id, 'aria-hidden': true }, amount + unit));
            }
            return h('div', { key, className: 'tt-glass-card', role: 'group', 'aria-label': title },
              h('div', { className: 'tt-glass-title' }, icon(path), title),
              slider('transparency', key === 'main' ? 'glassVisibility' : 'glassTransparency', 100, '%'),
              slider('blur', 'glassBlur', 60, 'px'));
          }

          return h('div', { className: 'tt-glass' }, h('style', null, glassControlCss),
            h('div', { className: 'tt-glass-actions' },
              ...[['clear', 'glassClear'], ['balanced', 'glassBalanced'], ['focus', 'glassFocus']].map(presetButton),
              h('button', { type: 'button', className: 'tt-button tt-glass-reset',
                onClick: () => { setSelected('main'); choose({ ...state, glass: glassPreset('balanced') }); } },
                icon('M3 4v6h6M3 10a9 9 0 1 1 2 8', 15), t('glassReset'))),
            source && h('div', { className: 'tt-glass-sample', 'aria-hidden': true,
              style: { backgroundColor: sidebar ? 'var(--dsw-specific-sidebar-fill)' : 'var(--dsw-alias-bg-base)' } },
              h('img', { src: source, alt: '', style: { opacity: preview.transparency / 100, filter: glassBlur(preview) } }),
              h('span', { style: selected === 'main' || sidebar ? { background: 'var(--dsw-alias-bg-layer-1)' } : {
                background: `color-mix(in srgb, var(--dsw-alias-bg-base) ${100-zone.transparency}%, transparent)`, backdropFilter: glassBlur(zone) } },
                t('glassPreview'), ' · ', previewTitle)),
            h('div', { className: 'tt-glass-grid' }, ...glassZones.map(card)),
            source && warn && h('p', { className: 'tt-muted tt-glass-hint', role: 'status' }, t('glassWarning')));
        }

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
        function FloatingPet({ value, activity = 'idle' }) {
  return value.state.pet ? h(RoamingPet, { ...value.state, activity }) : null;
}

function RoamingPet({ motion, walk, activity, companion }) {
  const storage = 'dsh.teyvat-themes.pet-position.v1';
  const root = React.useRef(null), button = React.useRef(null), menu = React.useRef(null);
  const drag = React.useRef(null), moved = React.useRef(false);
  const point = React.useRef(null), bounds = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const [gesture, setGesture] = React.useState(null);
  const [rest, setRest] = React.useState('idle');
  const [hover, setHover] = React.useState(false);
  const [keyboard, setKeyboard] = React.useState(false);
  const [held, setHeld] = React.useState(false);
  const [right, setRight] = React.useState(false);
  const reduced = useReducedMotion();
  const animate = motion && !reduced;
  const free = animate && activity === 'idle' && !open && !hover && !held && !keyboard;
  const roaming = free && walk;
  const resting = free && !walk;
  const manual = open && gesture?.name;
  React.useLayoutEffect(() => { if (activity !== 'idle') setGesture(null); }, [activity]);
  const mood = held ? 'held' : manual || (activity !== 'idle' ? activity : roaming ? 'walk' : resting ? rest : 'idle');
  // Use the same localized line in the menu and the accessible hint. ct falls back to shared status text.
  const line = name => ct(companion, name + 'Line');
  const hint = ct(companion, 'petHint') + (activity === 'idle' ? '' : ' · ' + line(activity));
  // One pending timeout at most. Interrupting rest cancels the entire sequence.
  React.useEffect(() => {
    setRest('idle');
    if (!resting) return;
    const sequence = [['tea', 8000], ['idle', sipMs], ['sleep', 24000], ['idle', 12000], ['tea', 18000]];
    let timer;
    function schedule(i) {
      const [next, delay] = sequence[i];
      timer = window.setTimeout(() => {
        setRest(next);
        schedule(i === sequence.length - 1 ? 1 : i + 1);
      }, delay);
    }
    schedule(0);
    return () => window.clearTimeout(timer);
  }, [resting]);
  React.useEffect(() => {
    if (!open || !gesture) return;
    const timer = window.setTimeout(() => setGesture(null), gesture.name === 'tea' ? sipMs : 3600);
    return () => window.clearTimeout(timer);
  }, [open, gesture]);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function save() {
    try { window.localStorage.setItem(storage, JSON.stringify(point.current)); } catch {}
  }
  function place(x, y) {
    const b = bounds.current;
    x = clamp(x, 6, b.right); y = clamp(y, b.top, b.bottom);
    point.current = { x, y };
    root.current.style.transform = `translate3d(${x}px,${y}px,0)`;
    if (menu.current) {
      const m = menu.current;
      const above = y - b.top > window.innerHeight - y - b.h;
      m.style.left = clamp(x + (b.w - m.offsetWidth) / 2, 6, innerWidth - m.offsetWidth - 6) - x + 'px';
      m.style.top = clamp(above ? y - m.offsetHeight - 6 : y + b.h + 6, b.top, innerHeight - m.offsetHeight - 6) - y + 'px';
    }
  }
  React.useLayoutEffect(() => {
    function resize() {
      const w = button.current.offsetWidth, h = button.current.offsetHeight;
      const right = innerWidth - w - 6, bottom = innerHeight - h - 6;
      bounds.current = { w, h, right, bottom, top: clamp(bottom, 6, 40) };
      const p = point.current;
      if (Number.isFinite(p?.x) && Number.isFinite(p?.y)) place(p.x, p.y);
      else place(right - 14, bottom - 120);
    }
    try { point.current = JSON.parse(window.localStorage.getItem(storage)); } catch {}
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  React.useLayoutEffect(() => {
    if (!open) return;
    const adjust = () => place(point.current.x, point.current.y);
    adjust();
    const observer = new ResizeObserver(adjust);
    observer.observe(menu.current);
    const outside = e => { if (!root.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside, true);
    return () => { observer.disconnect(); document.removeEventListener('pointerdown', outside, true); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!roaming) return;
    let frame, last = performance.now(), target = null;
    function tick(now) {
      const b = bounds.current, p = point.current;
      if (target?.area !== b) {
        target = { area: b, x: p.x > b.right / 2 ? 6 : b.right,
          y: clamp(p.y + (Math.random() - .5) * 64, b.top, b.bottom) };
        setRight(target.x > p.x);
      }
      const dx = target.x - p.x, dy = target.y - p.y;
      const distance = Math.hypot(dx, dy);
      const step = Math.min(64, now - last) * 0.022;
      last = now;
      if (distance <= step) { place(target.x, target.y); target = null; }
      else place(p.x + dx * step / distance, p.y + dy * step / distance);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [roaming]);
  function start(e) {
    if (!e.isPrimary || e.button !== 0 || drag.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    moved.current = false;
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, ...point.current };
  }
  function move(e) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    const dx = e.clientX - d.startX, dy = e.clientY - d.startY;
    if (!moved.current) {
      if (Math.hypot(dx, dy) < 4) return;
      moved.current = true;
      setHeld(true);
      setOpen(false);
    }
    place(d.x + dx, d.y + dy);
  }
  function end(e) {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    setHeld(false);
    if (moved.current) save();
  }
  function key(e) {
    if (e.key === 'Escape' && open) {
      e.stopPropagation(); setOpen(false); button.current.focus(); return;
    }
    if (e.target !== button.current || e.altKey || e.metaKey || e.ctrlKey) return;
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!dir) return;
    e.preventDefault(); e.stopPropagation(); setKeyboard(true);
    const step = e.shiftKey ? 40 : 8;
    place(point.current.x + dir[0] * step, point.current.y + dir[1] * step);
    save();
  }
  const action = (name, onClick) => h('button', { type: 'button', onClick }, ct(companion, name));
  return h('div', { ref: root, className: 'tt-rover', 'data-walk': roaming, 'data-motion': animate,
    onPointerEnter: e => { if (e.pointerType !== 'touch') setHover(true); }, onPointerLeave: () => setHover(false),
    onKeyDown: key, onFocus: e => setKeyboard(e.target.matches(':focus-visible')),
    onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) { setKeyboard(false); setOpen(false); } }
  },
    h('style', null, `
      .tt-rover{position:fixed;left:0;top:0;pointer-events:none;user-select:none;-webkit-app-region:no-drag;color:var(--dsw-alias-label-primary)}
      .tt-rover button{font:inherit;color:inherit;cursor:pointer;border-radius:10px}
      .tt-rover button:focus-visible{outline:2px solid var(--dsw-alias-label-secondary);outline-offset:2px}
      .tt-rover .tt-grip{display:block;pointer-events:auto;touch-action:none;cursor:grab;width:min(112px,26vw,34vh);height:auto;aspect-ratio:160/188;background:none;border:0;padding:0;filter:drop-shadow(0 4px 3px #41260e38)}
      .tt-rover .tt-grip:active{cursor:grabbing}.tt-rover .tt-grip *{pointer-events:none}
      .tt-rover .tt-portrait{width:100%;height:auto;display:block}
      .tt-rover .tt-talk{position:absolute;pointer-events:auto;width:min(206px,calc(100vw - 12px));max-height:calc(100vh - 48px);overflow:auto;box-sizing:border-box;padding:10px;border-radius:14px;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 6px 20px #26160826;font:12px/1.5 system-ui,sans-serif}
      .tt-talk [role=status]{margin:0 2px 8px}.tt-rover .tt-choices{display:grid;grid-template-columns:1fr 1fr;gap:5px}.tt-rover .tt-choices button{padding:4px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2)}.tt-rover .tt-choices button:hover{border-color:var(--dsw-alias-label-secondary)}
    `),
    h('span', { role: 'status', style: { position: 'absolute', width: 1, height: 1, clipPath: 'inset(50%)', overflow: 'hidden' } },
      activity !== 'idle' && t(activity + 'Line')),
    h('button', { ref: button, type: 'button', className: 'tt-grip', title: hint, 'aria-label': hint, 'aria-expanded': open,
      onPointerDown: start, onPointerMove: move, onPointerUp: end, onPointerCancel: end, onLostPointerCapture: end,
      onClick: e => { if (e.detail && moved.current) return; setGesture(null); setOpen(!open); }
    }, h(CompanionArt, { character: companion, mood, animate, right, key: gesture?.id })),
    open && h('div', { className: 'tt-talk', role: 'group', ref: menu, 'aria-label': t('pet') },
      h('div', { style: { marginBottom: 8 }, 'aria-live': manual ? 'polite' : 'off' }, line(manual || activity)),
      h('div', { className: 'tt-choices' },
        action('tea', () => setGesture(g => ({ name: 'tea', id: (g?.id || 0) + 1 }))),
        action('greet', () => setGesture(g => ({ name: 'wave', id: (g?.id || 0) + 1 }))),
        (animate || walk) && action(walk ? 'stay' : 'walk', () => {
          save(); choose({ ...state, walk: !walk }); setOpen(false); setKeyboard(false); button.current.blur();
        }),
        action('hide', () => { save(); choose({ ...state, pet: false }); }))));
}

                // Keep the host's tree, status indicators, drag targets, menus and key handlers.
        // DSH 0.3.0-rc.3: ui-workspace/rows/Rows.tsx. Missing hooks opt out naturally.
        function questSidebarCSS(scheme, state) {
          const tone = (light, dark) => scheme === 'dark' ? dark : light;
          const accent = state?.followColor && state.quests && palette(state)?.accent[Number(scheme === 'dark')];
          const surface = (light, dark, weight, tint) =>
            `color-mix(in srgb, ${accent || tone(light, dark)} ${accent ? tint : weight}%, var(--dsw-specific-sidebar-fill))`;
          const wash = (light, dark, alpha) => accent ? accent + alpha : tone(light, dark);
          // Only the active wallpaper sets this variable. Keep hover and selection solid.
          const resting = color => `color-mix(in srgb, ${color} var(--tt-row-fill, 100%), transparent)`;
          return `
@media (forced-colors: none) {
  [role="treeitem"]:is([data-row-key^="workspace:"][aria-expanded], [data-row-key^="session:"][aria-selected]) {
    --tt-quest-gold: ${accent || tone('#643e03', '#ffdf94')};
    --dsw-alias-label-primary: ${accent ? tone('#131923', '#f9fbff') : tone('#17243a', '#fff8e9')};
    --dsw-alias-label-secondary: ${tone('#1c2839', '#f6f8ff')};
    --dsw-alias-label-tertiary: ${tone('#202c40', '#f1f5ff')};
    --dsw-alias-label-caption: var(--dsw-alias-label-tertiary);
    --dsw-alias-interactive-bg-hover: ${tone('#153b6014', '#ffffff14')};
    --dsw-alias-button-elevated-fill: var(--dsw-alias-bg-layer-1);
    color: var(--dsw-alias-label-primary);
    border-radius: 3px;
    background-clip: padding-box;
  }
  [role="treeitem"][data-row-key^="workspace:"][aria-expanded] {
    --dsw-alias-label-primary: ${accent ? mix(accent, tone('#000000','#FFFFFF'), .48) : tone('#412500', '#fff0c6')};
    font-weight: 600;
    background-color: ${resting(surface('#fff3d9', '#161d2c', 60, 7))};
    background-image: linear-gradient(105deg, ${wash('#e6b86520', '#82714220', '0D')}, transparent 80%);
    box-shadow: inset 0 1px color-mix(in srgb, var(--tt-quest-gold) 36%, transparent), inset 0 -1px color-mix(in srgb, var(--tt-quest-gold) 20%, transparent);
  }
  [role="treeitem"][data-row-key^="workspace:"][aria-expanded]:is(:hover, :focus-within) {
    background-color: ${surface('#ffecbf', '#252738', 70, 12)};
  }
  /* Ornament occupies only the resting folder cell. Hover keeps the native disclosure arrow. */
  [role="treeitem"][data-row-key^="workspace:"][aria-expanded] > span:first-child > svg:only-child {
    display: none;
  }
  [role="treeitem"][data-row-key^="workspace:"][aria-expanded] > span:first-child:has(> svg:only-child)::before {
    content: '';
    pointer-events: none;
    width: 10px;
    height: 10px;
    box-sizing: border-box;
    transform: rotate(45deg);
    border: 1px solid var(--tt-quest-gold);
    background: linear-gradient(135deg, ${accent ? `${accent}, ${mix(accent, '#FFFFFF', .34)}` : tone('#b57a1f, #694009', '#fff2c2, #e6ae58')});
    box-shadow: inset 0 0 0 2px ${accent ? 'var(--dsw-specific-sidebar-fill)' : tone('#fff3d9', '#293750')}, 0 0 5px ${wash('#f7ca7759','#f7ca7759','59')};
  }
  [role="treeitem"][data-row-key^="workspace:"][aria-expanded="false"] > span:first-child::before {
    background: transparent;
  }
  [role="treeitem"][data-row-key^="session:"][aria-selected] {
    background-color: ${resting(surface('#f9faff', '#223045', 50, 2))};
    background-image: linear-gradient(105deg, ${wash('#93b0ce0d', '#7396c50d', '08')}, transparent 75%);
  }
  [role="treeitem"][data-row-key^="session:"][aria-selected="false"]:is(:hover, :focus-within) {
    background-color: ${surface('#e3ecf6', '#29384c', 70, 10)};
  }
  [role="treeitem"][data-row-key^="session:"][aria-selected="true"] {
    background-color: ${surface('#d2ecff', '#11304c', 85, 16)};
    background-image: linear-gradient(90deg, ${accent || tone('#005491', '#5bd8ff')} 3px, ${wash('#5db2ff1a', '#3f9fd51a', '0D')} 3px, transparent 70%);
    --dsw-alias-label-primary: ${accent ? tone('#101622','#ffffff') : tone('#04294b', '#ffffff')};
  }
  [role="treeitem"]:is([data-row-key^="workspace:"][aria-expanded], [data-row-key^="session:"][aria-selected]):focus-visible {
    outline: 2px solid var(--tt-quest-gold);
    outline-offset: -3px;
  }
}`;
        }
        function QuestSidebar({ value }) {
          return value ? h('style', { 'data-teyvat': 'quest-sidebar' }, questSidebarCSS(value.scheme, value.state)) : null;
        }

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
