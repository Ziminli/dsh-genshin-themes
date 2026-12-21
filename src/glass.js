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
