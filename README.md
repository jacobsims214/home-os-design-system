# Home OS Design System

The design system for [Home OS](https://github.com/jacobsims214/home-os), the open-source, self-hosted household operating system. Every Home OS screen is built from this kit:

- design tokens
- React components
- six page layouts
- the logo and icons

<img src="design-system/assets/Logos/homeos-lockup.svg" alt="Home OS" height="48">

## What's here

| Folder | What |
| --- | --- |
| [`design-system/`](design-system/) | **The source of truth.** [`README.md`](design-system/README.md) is the brand book. [`tokens.json`](design-system/tokens.json) and the generated [`tokens.css`](design-system/tokens.css) hold the colours (6 themes), type, spacing, radius and shadows. `components/` holds `bundle.js` (40 React components on `window.HomeOS`), `bundle.css` (the `ho-*` classes), `index.d.ts`, and a live `preview.html` and `README.md` for every component. `assets/` holds the logos and 33 icons. |
| [`examples/`](examples/) | `today.html`: the Today page built only from the kit. Open it in a browser. |
| [`design-canvas/`](design-canvas/) | Source of the design canvas: the theme comparison, foundation, component and layout boards, and the rebuilt pages. |
| [`logo-exploration/`](logo-exploration/) | Contact sheets from the logo rounds that led to the Bento house. |
| [`scripts/`](scripts/) | `build_tokens_css.py` regenerates `tokens.css` from `tokens.json`. |

The same system is browsable on claude.ai:

- [Design System](https://claude.ai/artifact/A4osQYqwe7PKM7L9vr3Lo4)
- [Design canvas](https://claude.ai/artifact/Q4rGHD5jCR8HUZjuvr1oBs)
- [Logo exploration](https://claude.ai/artifact/E3jRtxn9gMmKns6c4pf2pC)

## Principles

1. **Compartments, not clutter.** Every block is a card with one job; pages are bento grids of cards.
2. **The roof colour means now.** `--now` is reserved for what needs attention right now.
3. **Calm by default.** Quiet ground, strong ink.
4. **Build from the kit.** A new need becomes a new component, not a one-off.
5. **Everyone reads it.** 15 px body text, 44 px targets, 4.5:1 contrast in every theme, and colour is never the only signal.

## Quick start

```html
<html data-theme="harbor">
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components/bundle.css">
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="design-system/components/bundle.js"></script>
```

```jsx
const { AppShell, PageHeader, Bento, Card, Kicker, RowList, TodoRow } = window.HomeOS;

<AppShell active="today">
  <PageHeader eyebrow="Thursday, December 3" title="Good afternoon, Jacob" />
  <Bento stretch>
    <Card tone="hero" className="ho-w2"><Kicker>Up next · in 36 min</Kicker>…</Card>
    <Card tone="now" title="Needs you" count={3} className="ho-w1">
      <RowList><TodoRow title="Pay Orchard Plumbing" meta="$285.00 · 19 days late" action="Mark paid" /></RowList>
    </Card>
  </Bento>
</AppShell>
```

Fonts are Lexend and Inter from Google Fonts. Set `data-theme` on `<html>` to `harbor` (default), `night` (dark), `sandbar`, `evergreen`, `indigo` or `plum`.

## Themes

Harbor is the default and Night is dark mode. Sandbar, Evergreen, Indigo and Plum are alternate palettes kept while the final colour is chosen; delete the ones that don't make the cut from `tokens.json`, then rerun the script. Every theme passes 4.5:1 for all text pairs listed in the brand book.

## Page layouts

| Layout | Component | Used by |
| --- | --- | --- |
| Frame | `AppShell` | every desktop page |
| Dashboard | `Bento` | Today, Money, House overview |
| Split | `Split` | Calendar, Meals, one list on desktop |
| Collection | `Collection` | Documents, People, Recipes, Assets, Vehicles, Pets, Vendors, Guides |
| Detail | `DetailHeader` + `Tabs` + `Bento` | one person, property, vehicle, pet, bill or document |
| Form | `FormRow` | Settings, setup, long edit flows |
| Phone stack | `PhoneScreen` + `TabBar` | every page on a phone |

## Changing tokens

Edit `design-system/tokens.json`, then run:

```sh
python3 scripts/build_tokens_css.py
```

Components only use the semantic tokens, so a new value flows everywhere.

## Still to design

- Sheets and dialogs
- The notification centre
- The maintenance board
- A responsive table
- The secrets vault
- Onboarding
