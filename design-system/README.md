# Home OS

Home OS is an open-source, self-hosted household operating system. It brings a family's calendar, meals and groceries, lists, documents, people, the house and the money into one calm place, so everyone knows what's happening and what's theirs to do.

This design system is the kit every screen is built from: tokens, components, page layouts and brand assets. A new screen should be a layout filled with existing components. When a screen needs something the kit doesn't have, add it to the kit as a new component rather than building a one-off.

## Principles

1. **Compartments, not clutter.** Every block is a Card with one job. Pages are bento grids of cards, not long scrolls of everything.
2. **The roof colour means now.** `now` (apricot in Harbor) is only for what needs attention right now: the next event's countdown, an overdue bill, the one card of things that are yours to do, the current-time line. If everything is apricot, nothing is.
3. **Calm by default.** A quiet ground (`bg`), strong ink (`ink`) and plenty of space. The app stays still until something matters.
4. **Build from the kit.** Use the six layouts and the components. No hard-coded colours: components use semantic tokens only, so every theme works.
5. **Everyone reads it.** Kids, grandparents, a sitter on day one. Body text is 15 px or larger, touch targets 44 px, text contrast at least 4.5:1 in every theme, and colour is never the only signal.

## Voice and content

- **Plain and specific.** Say "Pay Orchard Plumbing, $285.00, 19 days late", not "You have an overdue item".
- **Say what to do next.** Every empty state and banner offers one action.
- **Keep system limits out of the way.** Explain what Home OS can't track in Help, not on Today.
- **Use people's names.** "Noah's soccer practice", "Checked by Amber". Each person keeps one colour (`p1` to `p5`), always shown with their name.
- **Write in sentence case.** Buttons start with a verb ("Add event", "Mark paid"). Avoid exclamation marks and emoji.
- **Write dates and money the way people say them.** "Sat", "in 36 min", "$2,572.99". Figures use tabular numerals.

## Colour

Components only use semantic tokens, never raw values. A theme is a different set of values for the same names.

- **Harbor** is the default: deep ocean `brand`, apricot `now`, cool neutral grounds.
- **Night** is the dark theme.
- **Sandbar, Evergreen, Indigo and Plum** are alternate palettes kept while the final colour is chosen. Delete the ones you don't use.

Key pairs that pass 4.5:1 in every theme:

- `ink`, `ink-2` and `ink-3` on `bg`, `surface` and `surface-2`
- `brand-ink` on `brand`
- `now-text` on `now-soft`
- `now-ink` on `now`
- `hero-ink` and `hero-muted` on `hero` and `hero-2`
- `ok` on `ok-soft`
- `danger` on `danger-soft`

Status always comes with words, and `ok` and `danger` also differ in lightness.

## Type

Lexend (headings and figures) and Inter (everything you read in a row), both from Google Fonts. IBM Plex Mono is only for keyboard hints and code.

- `display`: the Today greeting only.
- `title-1`: page titles.
- `title-2`: hero and section titles.
- `title-3`: card titles.
- `body`: reading text.
- `small`: meta text.
- `label`: uppercase labels and day names.
- `figure`: money and big numbers.

## Shape and space

Radius grows as things get bigger and calmer:

- `radius-sm` (10): controls.
- `radius-md` (16): cards.
- `radius-lg` (24): hero cards and sheets.
- `radius-full`: chips and avatars.

Spacing comes in 4 px steps:

- Cards are padded `space-5` (20) on desktop and `space-4` (16) on phones.
- Cards sit `space-3` (12) apart.
- Page sections sit `space-5` (20) apart.

## Page layouts

Six layouts cover every screen. Each one is a component, so pages are composed rather than drawn.

| Layout | Component | Used by |
| --- | --- | --- |
| Frame | `AppShell` (sidebar + page column) | every desktop page |
| 1. Dashboard | `Bento` with cards sized `ho-w2` / `ho-w15` / `ho-w1` / `ho-wfull` | Today, Money, House overview |
| 2. Split | `Split` (main + 280 px rail) | Calendar, Meals, one list on desktop |
| 3. Collection | `Collection` grid + a toolbar | Documents, People, Recipes, Assets, Vehicles, Pets, Vendors, Guides |
| 4. Detail | `DetailHeader` + `Tabs` + `Bento` | a person, property, vehicle, pet, bill or document |
| 5. Form | `FormRow` inside a narrow `AppShell` | Settings, setup, long edit flows |
| 6. Phone stack | `PhoneScreen` (header, stacked cards, `TabBar`) | every page on a phone |

On a dashboard:

- The hero card ("Up next") comes first.
- The single `now` card ("Needs you") sits beside it.
- Today's things come next, then summaries.

On phones the same cards stack in the same order.

## Navigation

- **Desktop:** the `Sidebar` has Today, Calendar, Meals and Lists, then a Household group (Documents, People, House, Money, Guides), then Settings. Properties, Assets, Vehicles, Pets, Vendors and Maintenance all live under **House**.
- **Phone:** the `TabBar` has Today, Calendar, Meals, Lists and More.

## Iconography

24 px outline icons with a 1.8 stroke and round caps and joins, drawn in `currentColor`. They are in the Icons asset group and available as `<Icon name="…">`. Icons support a label and never replace one, except in an `IconButton`, which always carries an accessible `label`.

## Logo

The Bento house: three compartments under one roof.

- The compartments take `brand` (or `hero-ink` on a hero ground).
- The roof always takes `now`.
- The wordmark is "Home OS" in Lexend SemiBold, tracking −2%.
- Minimum size is 16 px for the mark and 20 px for the lockup.
- Clear space equals the roof's height on every side.
- Files are in the Logos asset group. In code, use `<Logo>` so the mark follows the theme.

## Using this system in code

Load `tokens.css`, `components/bundle.css`, React 18, then `components/bundle.js`. Components are on `window.HomeOS`. Wrap app content in an element with `class="ho"`; `AppShell` and `PhoneScreen` already do. To switch theme, set `data-theme="harbor|night|sandbar|evergreen|indigo|plum"` on `<html>`.

```jsx
const { AppShell, PageHeader, Bento, Card, Kicker, RowList, TodoRow, Button } = window.HomeOS;

<AppShell active="today">
  <PageHeader eyebrow="Thursday, December 3" title="Good afternoon, Jacob" />
  <Bento stretch>
    <Card tone="hero" className="ho-w2">
      <Kicker>Up next · in 36 min</Kicker>…
    </Card>
    <Card tone="now" title="Needs you" count={3} className="ho-w1">
      <RowList>
        <TodoRow title="Pay Orchard Plumbing" meta="$285.00 · 19 days late" action="Mark paid" />
      </RowList>
    </Card>
  </Bento>
</AppShell>
```

Every class in `bundle.css` is prefixed `ho-`. The class names match the component parts one to one, so the CSS can move straight into the app's Next.js and Tailwind setup.
