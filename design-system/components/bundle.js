/* @ds-bundle: {"format": 4, "namespace": "HomeOS", "components": [{"name": "Logo"}, {"name": "Icon"}, {"name": "Button"}, {"name": "IconButton"}, {"name": "Chip"}, {"name": "Avatar"}, {"name": "Card"}, {"name": "RowList"}, {"name": "Row"}, {"name": "EventRow"}, {"name": "BillRow"}, {"name": "TodoRow"}, {"name": "CheckItem"}, {"name": "DateBlock"}, {"name": "Stat"}, {"name": "StatGroup"}, {"name": "Kicker"}, {"name": "NowLine"}, {"name": "Progress"}, {"name": "Field"}, {"name": "Input"}, {"name": "InputRow"}, {"name": "Segmented"}, {"name": "Switch"}, {"name": "Banner"}, {"name": "Toast"}, {"name": "EmptyState"}, {"name": "PageHeader"}, {"name": "Tabs"}, {"name": "Sidebar"}, {"name": "TabBar"}, {"name": "AppShell"}, {"name": "Bento"}, {"name": "Split"}, {"name": "Collection"}, {"name": "DetailHeader"}, {"name": "FormRow"}, {"name": "PhoneScreen"}, {"name": "MiniMonth"}, {"name": "EventBlock"}]} */
(function () {
  var React = window.React, h = React.createElement;
  var ICONS = {"sun": "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4", "cal": "M5.5 5h13A2.5 2.5 0 0 1 21 7.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-11A2.5 2.5 0 0 1 5.5 5zM3 10h18M8 3v4M16 3v4", "meal": "M7 3v8a2 2 0 0 0 4 0V3M9 13v8M17 21V3c-2 1.5-3 4-3 7h3", "list": "M10 6h10M10 12h10M10 18h10M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17", "doc": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5", "people": "M5.5 8a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0M3 20a6 6 0 0 1 12 0M14.5 9a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0M16 14.2A5 5 0 0 1 21 19", "house": "M4 11l8-7 8 7v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM10 21v-6h4v6", "money": "M6 6h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM3 10h18M16 15h2", "book": "M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3", "gear": "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1", "search": "M4.5 11a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0M20 20l-4.3-4.3", "bell": "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4", "plus": "M12 5v14M5 12h14", "check": "M5 12.5l4.5 4.5L19 7", "chev": "M9 6l6 6-6 6", "left": "M15 6l-6 6 6 6", "down": "M6 9l6 6 6-6", "clock": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M12 7v5l3 2", "chat": "M4 5h16v11H9.5L4 20z", "cart": "M3 4h2.5l2 11h10.5l2-8H6.5M7.7 19.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M15.7 19.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0", "alert": "M12 4l9 16H3zM12 10v4M12 17v.5", "menu": "M4 7h16M4 12h16M4 17h16", "repeat": "M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3", "filter": "M4 5h16l-6 8v6l-4-2v-4z", "upload": "M12 16V4M7 9l5-5 5 5M5 20h14", "lock": "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z", "grid": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", "file": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4", "car": "M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 16v3M17 16v3", "pet": "M5.2 10a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M15.2 10a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M8.2 6a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12.2 6a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 12c-3 0-5 3-5 5.5 0 1.5 1.5 2 2.5 1.5S11 18 12 18s1.5.5 2.5 1S17 19 17 17.5C17 15 15 12 12 12z", "edit": "M4 20h4L19 9l-4-4L4 16zM14 6l4 4", "dots": "M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", "phone": "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2"};
  var PEOPLE = { Jacob: 'p1', Amber: 'p2', Maya: 'p3', Noah: 'p4', Lily: 'p5' };
  function cx() { var out = []; for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); } return out.join(' '); }
  function personVar(who, color) { return 'var(--' + (color || PEOPLE[who] || 'p1') + ')'; }
  function omit(o, keys) { var r = {}; for (var k in o) { if (keys.indexOf(k) < 0) r[k] = o[k]; } return r; }

  function Icon(p) {
    return h('svg', { className: cx('i', p.size === 'sm' && 'i-sm', p.className), viewBox: '0 0 24 24', 'aria-hidden': p.label ? undefined : 'true', role: p.label ? 'img' : undefined, 'aria-label': p.label },
      h('path', { d: ICONS[p.name] || '' }));
  }
  function Logo(p) {
    var size = p.size || 32;
    var mark = h('svg', { className: cx('ho-mark', p.onHero && 'ho-mark--onhero'), width: size, height: size, viewBox: '0 0 48 48', role: p.wordmark ? undefined : 'img', 'aria-label': p.wordmark ? undefined : 'Home OS', 'aria-hidden': p.wordmark ? 'true' : undefined },
      h('path', { className: 'r', d: 'M24 6L41 18H7z', strokeWidth: 3, strokeLinejoin: 'round' }),
      h('rect', { className: 'c', x: 6, y: 22, width: 17, height: 21, rx: 3.5 }),
      h('rect', { className: 'c', x: 26, y: 22, width: 16, height: 9, rx: 3.5 }),
      h('rect', { className: 'c', x: 26, y: 34, width: 16, height: 9, rx: 3.5 }));
    if (!p.wordmark) return mark;
    return h('span', { className: 'ho-logo', style: { display: 'inline-flex', alignItems: 'center', gap: Math.round(size * 0.3) + 'px' } }, mark,
      h('span', { style: { fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: Math.round(size * 0.8) + 'px', letterSpacing: '-0.02em', lineHeight: 1, color: p.onHero ? 'var(--hero-ink)' : 'var(--ink)' } }, 'Home OS'));
  }
  function Button(p) {
    var rest = omit(p, ['variant', 'size', 'icon', 'block', 'className', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cx('ho-btn', 'ho-btn--' + (p.variant || 'secondary'), p.size && 'ho-btn--' + p.size, p.block && 'ho-btn--block', p.className) }),
      p.icon ? h(Icon, { name: p.icon, size: 'sm' }) : null, p.children);
  }
  function IconButton(p) {
    var rest = omit(p, ['icon', 'label', 'dot', 'size', 'className']);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cx('ho-iconbtn', p.size === 'lg' && 'ho-iconbtn--lg', p.className), 'aria-label': p.label }),
      h(Icon, { name: p.icon }), p.dot ? h('span', { className: 'ho-dot' }) : null);
  }
  function Chip(p) {
    return h('span', { className: cx('ho-chip', p.tone && p.tone !== 'neutral' && 'ho-chip--' + p.tone, p.className) }, p.icon ? h(Icon, { name: p.icon, size: 'sm' }) : null, p.children);
  }
  function Avatar(p) {
    return h('span', { className: cx('ho-avatar', p.size && 'ho-avatar--' + p.size), style: { background: personVar(p.name, p.color) }, title: p.name }, (p.name || '?').charAt(0));
  }
  function Card(p) {
    var head = p.title ? h('div', { className: 'ho-card__head' },
      h('h2', { className: 'ho-card__title' }, p.title, p.count != null ? h('span', { className: 'ho-card__count' }, p.count) : null),
      p.action ? h('a', { href: p.href || '#', className: 'ho-card__link', onClick: p.onAction }, p.action, h(Icon, { name: 'chev', size: 'sm' })) : null) : null;
    var Tag = p.as || 'section';
    return h(Tag, { className: cx('ho-card', p.tone && p.tone !== 'plain' && 'ho-card--' + p.tone, p.flush && 'ho-card--flush', p.className), style: p.style }, head, p.children);
  }
  function RowList(p) { return h('div', { className: cx('ho-rows', p.className) }, p.children); }
  function Row(p) {
    return h('div', { className: cx('ho-row', p.className), style: p.style }, p.lead || null,
      h('div', { className: 'ho-row__main' }, h('span', { className: 'ho-row__title' }, p.title), p.meta ? h('span', { className: 'ho-row__meta' }, p.meta) : null),
      p.end ? h('div', { className: 'ho-row__end' }, p.end) : null);
  }
  function EventRow(p) {
    var c = personVar(p.who, p.color);
    return h('div', { className: 'ho-row' },
      h('span', { className: 'ho-event__time' }, p.time),
      h('span', { className: 'ho-event__bar', style: { background: c } }),
      h('div', { className: 'ho-row__main' },
        h('span', { className: 'ho-row__title' }, p.title, p.countdown ? ' ' : null, p.countdown ? h(Chip, { tone: 'now-solid' }, p.countdown) : null),
        h('span', { style: { display: 'flex', gap: '8px', alignItems: 'center' } }, p.who ? h('span', { className: 'ho-who', style: { color: c } }, p.who) : null, p.meta ? h('span', { className: 'ho-row__meta' }, p.meta) : null)));
  }
  function DateBlock(p) { return h('span', { className: cx('ho-date', p.late && 'ho-date--late') }, h('small', null, p.month), h('b', null, p.day)); }
  function BillRow(p) {
    var tone = p.tone || (p.late ? 'danger' : 'neutral');
    return h(Row, { lead: h(DateBlock, { month: p.month, day: p.day, late: p.late }), title: p.title, meta: p.meta,
      end: [h('span', { className: 'ho-amount', key: 'a' }, p.amount), p.status ? h(Chip, { tone: tone, key: 's' }, p.status) : null] });
  }
  function TodoRow(p) {
    return h(Row, { title: p.title, meta: p.meta, end: p.action ? h(Button, { size: 'sm', onClick: p.onAction }, p.action) : null });
  }
  function CheckItem(p) {
      var st = React.useState(!!p.done), done = st[0], set = st[1];
      return h('label', { className: cx('ho-check', done && 'is-done') },
        h('input', { type: 'checkbox', checked: done, onChange: function () { set(!done); if (p.onChange) p.onChange(!done); }, style: { position: 'absolute', opacity: 0, width: 0, height: 0 } }),
        h('span', { className: 'ho-check__box' }, done ? h(Icon, { name: 'check', size: 'sm' }) : null),
        h('span', { className: 'ho-row__main' }, h('span', { className: 'ho-row__title' }, p.label), p.meta ? h('span', { className: 'ho-row__meta' }, p.meta) : null),
        p.qty ? h('span', { className: 'ho-qty' }, p.qty) : null);
  }
  function Stat(p) { return h('div', { className: 'ho-stat' }, h('b', null, p.value), h('span', null, p.label)); }
  function StatGroup(p) { return h('div', { className: 'ho-stats' }, p.children); }
  function Kicker(p) { return h('span', { className: 'ho-kicker' }, p.children); }
  function NowLine(p) { return h('div', { className: 'ho-nowline', role: 'presentation' }, h('b', null, p.time), h('i')); }
  function Progress(p) {
    var pct = Math.max(0, Math.min(100, p.value || 0));
    return h('div', { className: 'ho-progress', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': p.label }, h('span', { style: { width: pct + '%' } }));
  }
  function Field(p) {
    return h('label', { className: 'ho-field' }, h('span', { className: 'ho-field__label' }, p.label), p.children, p.hint ? h('span', { className: 'ho-field__hint' }, p.hint) : null);
  }
  function Input(p) { return h('input', Object.assign({}, omit(p, ['className']), { className: cx('ho-input', p.className) })); }
  function InputRow(p) {
    return h('label', { className: 'ho-inputrow' }, h(Icon, { name: p.icon || 'plus', size: 'sm' }), h('input', omit(p, ['icon'])));
  }
  function Segmented(p) {
      var st = React.useState(p.value || (p.options || [])[0]), v = st[0], set = st[1];
      return h('div', { className: 'ho-seg', role: 'tablist', 'aria-label': p.label },
        (p.options || []).map(function (o) { return h('button', { type: 'button', role: 'tab', key: o, 'aria-selected': o === v, className: o === v ? 'is-active' : '', onClick: function () { set(o); if (p.onChange) p.onChange(o); } }, o); }));
  }
  function Switch(p) {
      var st = React.useState(!!p.on), on = st[0], set = st[1];
      return h('button', { type: 'button', role: 'switch', 'aria-checked': on, className: cx('ho-switch', on && 'is-on'), onClick: function () { set(!on); if (p.onChange) p.onChange(!on); }, style: { border: 'none', background: 'none', padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' } }, h('i'), p.label);
  }
  function Banner(p) {
    return h('div', { className: cx('ho-banner', p.tone === 'now' && 'ho-banner--now'), role: p.tone === 'now' ? 'alert' : undefined },
      h(Icon, { name: p.icon || (p.tone === 'now' ? 'alert' : 'chat') }),
      h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } }, p.title ? h('span', { className: 'ho-strong' }, p.title) : null, p.children ? h('span', { className: 'ho-small' }, p.children) : null),
      p.action || null);
  }
  function Toast(p) {
    return h('div', { className: 'ho-toast', role: 'status' }, h(Icon, { name: p.icon || 'check' }), h('span', { style: { flex: 1 } }, p.children),
      p.action ? h('a', { href: '#', onClick: p.onAction }, p.action) : null);
  }
  function EmptyState(p) {
    return h('div', { className: 'ho-empty' }, h('span', { className: 'ho-empty__icon' }, h(Icon, { name: p.icon || 'plus' })),
      h('span', { className: 'ho-title3' }, p.title), p.children ? h('span', { className: 'ho-small ho-muted', style: { maxWidth: '300px' } }, p.children) : null, p.action || null);
  }
  function PageHeader(p) {
    return h('header', { className: 'ho-pagehead' },
      h('div', { className: 'ho-pagehead__titles' }, p.eyebrow ? h('span', { className: 'ho-small ho-faint' }, p.eyebrow) : null, h('h1', { className: p.size === 'display' ? 'ho-display' : 'ho-title1' }, p.title)),
      h('div', { className: 'ho-pagehead__actions' }, p.actions || null, p.notifications === false ? null : h(IconButton, { icon: 'bell', label: 'Notifications', dot: !!p.unread })));
  }
  function Tabs(p) {
      var st = React.useState(p.value || (p.items || [])[0]), v = st[0], set = st[1];
      return h('nav', { className: 'ho-tabs', 'aria-label': p.label || 'Sections' },
        (p.items || []).map(function (t) { return h('a', { href: '#', key: t, className: t === v ? 'is-active' : '', 'aria-current': t === v ? 'page' : undefined, onClick: function (e) { e.preventDefault(); set(t); if (p.onChange) p.onChange(t); } }, t); }));
  }
  var NAV_MAIN = [['today', 'Today', 'sun'], ['calendar', 'Calendar', 'cal'], ['meals', 'Meals', 'meal'], ['lists', 'Lists', 'list']];
  var NAV_HOUSE = [['documents', 'Documents', 'doc'], ['people', 'People', 'people'], ['house', 'House', 'house'], ['money', 'Money', 'money'], ['guides', 'Guides', 'book']];
  function Sidebar(p) {
    var counts = p.counts || {};
    var item = function (n) { var on = n[0] === p.active; return h('a', { key: n[0], href: '#', className: cx('ho-nav__item', on && 'is-active'), 'aria-current': on ? 'page' : undefined }, h(Icon, { name: n[2] }), n[1], counts[n[0]] ? h('em', null, counts[n[0]]) : null); };
    return h('nav', { className: 'ho-nav', 'aria-label': 'Main', style: { height: '100%' } },
      h('div', { className: 'ho-nav__brand' }, h(Logo, { size: 26 }), 'Home OS'),
      h('button', { type: 'button', className: 'ho-household' }, h('span', { className: 'ho-avatar', style: { background: 'var(--brand)', color: 'var(--brand-ink)', borderRadius: '9px' } }, (p.household || 'S').charAt(0)),
        h('span', { style: { display: 'flex', flexDirection: 'column', lineHeight: '18px', flex: 1 } }, h('span', { className: 'ho-strong', style: { fontSize: '14px' } }, p.household || 'Sims family'), h('span', { className: 'ho-small ho-faint' }, p.householdMeta || '5 people · 1 home')), h(Icon, { name: 'down', size: 'sm' })),
      h('div', { className: 'ho-search' }, h(Icon, { name: 'search', size: 'sm' }), 'Search everything', h('span', { className: 'ho-kbd' }, '/')),
      NAV_MAIN.map(item), h('span', { className: 'ho-nav__group' }, 'Household'), NAV_HOUSE.map(item),
      h('div', { style: { marginTop: 'auto', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '2px' } },
        h('a', { href: '#', className: cx('ho-nav__item', p.active === 'settings' && 'is-active') }, h(Icon, { name: 'gear' }), 'Settings'),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px' } }, h(Avatar, { name: p.user || 'Jacob' }),
          h('span', { style: { display: 'flex', flexDirection: 'column', lineHeight: '18px' } }, h('span', { className: 'ho-strong', style: { fontSize: '13px' } }, p.user || 'Jacob'), h('span', { className: 'ho-small ho-faint' }, p.role || 'Owner')))));
  }
  var TABS = [['today', 'Today', 'sun'], ['calendar', 'Calendar', 'cal'], ['meals', 'Meals', 'meal'], ['lists', 'Lists', 'list'], ['more', 'More', 'menu']];
  function TabBar(p) {
    return h('nav', { className: 'ho-tabbar', 'aria-label': 'Main' }, TABS.map(function (t) {
      var on = t[0] === p.active;
      return h('a', { key: t[0], href: '#', className: cx('ho-tab', on && 'is-active'), 'aria-current': on ? 'page' : undefined }, h('span', null, h(Icon, { name: t[2] })), t[1]);
    }));
  }
  function AppShell(p) {
    return h('div', { className: 'ho ho-shell', style: p.style },
      h('div', { className: 'ho-shell__nav' }, p.sidebar || h(Sidebar, { active: p.active, counts: p.counts })),
      h('main', { className: 'ho-shell__main' }, h('div', { className: cx('ho-page', p.narrow && 'ho-page--narrow') }, p.children)));
  }
  function Bento(p) { return h('div', { className: cx('ho-bento', p.stretch && 'ho-bento--stretch') }, p.children); }
  function Split(p) { return h('div', { className: 'ho-split' }, h('div', { className: 'ho-split__main' }, p.main), h('aside', { className: 'ho-split__rail' }, p.rail)); }
  function Collection(p) { return h('div', { className: 'ho-collection' }, p.children); }
  function DetailHeader(p) {
    return h('div', { className: 'ho-detailhead' }, p.lead || null,
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: 0 } }, p.eyebrow ? h('span', { className: 'ho-small ho-faint' }, p.eyebrow) : null, h('h1', { className: 'ho-title1' }, p.title), p.chips ? h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, p.chips) : null),
      p.actions || null);
  }
  function FormRow(p) {
    return h('div', { className: 'ho-formrow' }, h('div', { className: 'ho-formrow__label' }, h('span', { className: 'ho-strong' }, p.label), p.help ? h('span', { className: 'ho-small ho-muted' }, p.help) : null), h('div', { className: 'ho-formrow__control' }, p.children));
  }
  function PhoneScreen(p) {
    return h('div', { className: 'ho ho-phone', style: { height: (p.height || 844) + 'px' } }, p.header || null, h('div', { className: 'ho-phone__body' }, p.children), h(TabBar, { active: p.active }));
  }
  function MiniMonth(p) {
    var days = [], start = p.startOffset == null ? 0 : p.startOffset, n = p.days || 31;
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d, i) { days.push(h('span', { key: 'h' + i, className: 'is-head' }, d)); });
    for (var i = 0; i < start; i++) days.push(h('span', { key: 'b' + i, className: 'is-dim' }, ''));
    for (var d = 1; d <= n; d++) days.push(h('span', { key: 'd' + d, className: d === p.today ? 'is-today' : '' }, d));
    return h('div', { className: 'ho-month', 'aria-label': p.label }, days);
  }
  function EventBlock(p) {
    var bill = p.kind === 'bill';
    return h('div', { className: cx('ho-evblock', bill && 'ho-evblock--bill') }, h('i', { style: bill ? null : { background: personVar(p.who, p.color) } }),
      h('div', null, h('span', { className: 'ho-faint' }, p.time), h('span', { className: 'ho-strong' }, p.title), h('span', { className: 'ho-who', style: { color: bill ? 'var(--now-text)' : personVar(p.who, p.color) } }, bill ? 'Bill' : p.who)));
  }
  var api = { Logo: Logo, Icon: Icon, Button: Button, IconButton: IconButton, Chip: Chip, Avatar: Avatar, Card: Card, RowList: RowList, Row: Row, EventRow: EventRow, BillRow: BillRow, TodoRow: TodoRow, CheckItem: CheckItem, DateBlock: DateBlock, Stat: Stat, StatGroup: StatGroup, Kicker: Kicker, NowLine: NowLine, Progress: Progress, Field: Field, Input: Input, InputRow: InputRow, Segmented: Segmented, Switch: Switch, Banner: Banner, Toast: Toast, EmptyState: EmptyState, PageHeader: PageHeader, Tabs: Tabs, Sidebar: Sidebar, TabBar: TabBar, AppShell: AppShell, Bento: Bento, Split: Split, Collection: Collection, DetailHeader: DetailHeader, FormRow: FormRow, PhoneScreen: PhoneScreen, MiniMonth: MiniMonth, EventBlock: EventBlock, icons: Object.keys(ICONS) };
  window.HomeOS = Object.assign(window.HomeOS || {}, api);
})();
