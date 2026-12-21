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
