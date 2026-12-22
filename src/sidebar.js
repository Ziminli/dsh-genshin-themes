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
