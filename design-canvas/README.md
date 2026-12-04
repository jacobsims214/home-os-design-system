# Design canvas source

These are the source files of the Home OS design canvas on claude.ai:
https://claude.ai/artifact/Q4rGHD5jCR8HUZjuvr1oBs

- `homeos.css`: the shared stylesheet. It holds all six themes as CSS custom properties, plus the `.ho-*` component and layout classes. `design-system/components/bundle.css` is derived from it.
- `*.dc.html`: one file per board.
  - Themes, Brand, Foundations, Components, Layouts
  - the shared `Sidebar` and `TabBar` components
  - the rebuilt pages: Today, Calendar, Meals, Money, Documents, Person, Settings, plus Today and Groceries for phones
- `canvas.json`: where each board sits on the canvas.

The `.dc.html` files run inside the canvas runtime, which provides `./support.js`, so they won't open on their own in a browser. They're kept here as the design record. To build pages in code, use `design-system/`.
