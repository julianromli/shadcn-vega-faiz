# shadcn-vega-faiz

A component canvas for the shadcn/ui "vega" style. The main page (`/`) shows
all 68 components in `src/components/ui` on one canvas. You can pan and zoom
the canvas. Every example is a live component: you can click it, type in it,
and open its popups.

![The Button, Button Group, Combobox, Radio Group and Native Select groups at 57% zoom, in the light theme](docs/canvas-detail.png)

![The full canvas, zoomed out to fit all groups](docs/canvas-overview.png)

Built with React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui,
[UI SDK](https://ui-sdk.dev), [Motion](https://motion.dev),
[Sonner](https://sonner.emilkowal.ski), and
[affectUI](https://github.com/flohoeller/affectui).

## Design system

The components use a tactile style: a soft grey ground, white surfaces
raised by a fine ring and a crisp drop, one black primary action, and
controls that squeeze when you press them. Hierarchy comes from contrast
steps, not from bold text or colour.

The rules come from the `tactile-design` agent skill in
`.agents/skills/tactile-design` (linked from `.claude/skills/` for Claude
Code). Use it when you add or restyle a component.

- **Theme (`src/index.css`):** the shadcn tokens point at a 12-step grey
  scale, in light and dark. The page ground is light grey; cards, menus and
  dialogs are white. Body text is 13/20 in one weight (Inter Medium).
  Controls have 6px corners; cards and overlays have 8px corners.
- **Shadows:** seven utilities, each with its own dark value: `shadow-button`,
  `shadow-primary`, `shadow-badge`, `shadow-card`, `shadow-table`,
  `shadow-menu` and `shadow-modal`. In dark mode, every edge is one solid
  0.5px outline.
- **Fields** all look the same. The shadcn field controls (InputGroup,
  Select, NativeSelect, the Combobox chips and the Calendar dropdowns) use
  the `field-surface` utility in `src/index.css`, which copies affectUI's
  "clean" field: white with a hairline shadow, a firmer edge on hover and
  focus (no ring), and a red edge for an error. Fields are 32px (28px small,
  38px on touch). Field labels stay in the normal ink on an error; only the
  12/16 message is red. Other controls show a 2px focus ring.
- **Text inputs and pickers** come from
  [affectUI](https://github.com/flohoeller/affectui), in its "clean" style:
  TextField, TextArea, OtpInput, NumberInput, TagInput, DatePicker,
  TimePicker, ColorPicker and Rating. Each one is a single file with its
  own CSS. `src/index.css` maps affectUI's `--aui-*` variables to the theme,
  so they follow light and dark and use the grey focus colour. The files are
  kept identical to affectUI (an ESLint override in `eslint.config.js` turns
  off the rules their code does not follow), so you can update them with
  `npx shadcn add https://www.affectui.com/r/<name>-clean.json` and rename
  the file to `<name>.tsx`.
- **Colour** carries meaning only. Badge and Alert have `success`,
  `warning` and `info` variants.
- **Touch:** the `hit-area` utility gives a small control an invisible
  44×44px tap target on a touch screen.

### Motion

- One strong ease-out curve, `cubic-bezier(0.23, 1, 0.32, 1)`, is Tailwind's
  `ease-out`. Nothing uses `transition: all`, and every transition has a
  reduced-motion version.
- Menus, popovers, selects and tooltips open from 97% scale in 150ms and
  close in 120ms. Dialogs rise 16px with a 4px blur in 240ms. These are
  CSS transitions on UI SDK's `data-starting-style` and `data-ending-style`,
  so a quick reopen does not restart.
- Springs come from Motion. The values are in `src/lib/motion.ts`:
  - Tabs and segmented toggle groups have one sliding pill
    (`src/lib/sliding-pill.tsx`). It measures in layout pixels, so it lands
    in the right place at any canvas zoom.
  - The switch knob springs between the ends of its track.
  - The canvas camera pans with a spring that has no bounce.

### Sidebar geometry

The sidebar takes all its sizes from five CSS variables on its wrapper:
`--sb-pad`, `--sb-icon`, `--sb-gap`, `--sb-row` and `--sb-radius`. The other
sizes are calculated from these. Change `--sb-row` (28px, 32px or 40px) to
change the density, and the alignment stays correct:

- every icon centres on one vertical line, and every label starts on one
  edge;
- counts and row actions centre on the mirrored line at the right;
- rows touch, and space separates the groups;
- the sidebar header, the sidebar footer and the page's top bar are the same
  height (`--sb-band`).

## Start

```bash
bun install
bun run dev
```

Then open http://localhost:5173.

## Scripts

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `bun run dev`       | Starts the dev server.                        |
| `bun run build`     | Does a type check, then builds for production. |
| `bun run typecheck` | Does a type check of the app (`tsc -b`).      |
| `bun run lint`      | Runs ESLint.                                  |
| `bun run format`    | Formats the code with Prettier.               |

## Use the canvas

Each component has one group. Each row in a group compares one prop. All
other props, the text, and the icons stay the same. The label under each
example shows the prop value.

| Action                | Mouse or trackpad                         | Keyboard (canvas has focus) |
| --------------------- | ----------------------------------------- | --------------------------- |
| Pan                   | Drag empty space, scroll, or Space + drag | Arrow keys (Shift: larger steps) |
| Zoom                  | Ctrl or ⌘ + scroll, or pinch              | `+` and `-`                 |
| Fit all groups        | Fit button (bottom right)                 | `1`                         |
| Reset the view        | Reset button (bottom right)               | `0`                         |
| Change the theme      | Theme button (bottom right)               | `d`                         |

- On a touch screen, drag empty space to pan and pinch to zoom.
- Canvas keys work only when the canvas itself has focus. In an example, all
  keys go to the example.
- When you move keyboard focus to an example outside the view, the canvas
  moves to show it.
- A link to `#group-<name>` (for example `#group-button`) moves the canvas to
  that group. The canvas blocks all other links, so the page never changes.
- The canvas saves the camera position in `localStorage`. It saves nothing
  else.

## Project structure

```text
src/
├── App.tsx                    The main page. It shows the canvas.
├── components/
│   ├── canvas/
│   │   ├── canvas.tsx         Canvas shell, group layout, links, controls
│   │   ├── use-canvas-camera.ts  Pan, zoom, pinch, keys, focus, saving
│   │   ├── camera.ts          Camera math and storage
│   │   ├── layout.ts          Group placement, no overlap
│   │   ├── group.tsx          Group frame, comparison rows, example slots
│   │   ├── groups.tsx         One group for each component file
│   │   ├── variants.ts        The variant list
│   │   └── examples/          Example code and local sample data
│   ├── theme-provider.tsx
│   └── ui/                    The shadcn/ui components
├── hooks/
├── lib/
│   ├── motion.ts              Spring and easing values
│   └── sliding-pill.tsx       The sliding selection pill (tabs, toggles)
└── index.css                  Theme tokens and shadow utilities
```

The canvas only uses the components. The components do not import canvas
code, and the canvas does not change them.

## Add a component

1. Add the component:

   ```bash
   npx shadcn@latest add <name>
   ```

2. The new file comes in the stock shadcn style. Restyle it to match the
   [design system](#design-system): use the shadow utilities and not
   borders, and use transitions (not keyframes) for popups.
3. Write its examples in a file in `src/components/canvas/examples/`.
4. Add a group for it in `src/components/canvas/groups.tsx`. The key is the
   file name, for example `"button-group"`.
5. If the component has variants, add them to
   `src/components/canvas/variants.ts` with `every<...>()`.

### Coverage checks

- `bun run typecheck` fails when a list in `variants.ts` does not have all
  the values that the component supports. The error names the missing
  values.
- In development, the browser console shows an error when a file in
  `src/components/ui` has no group, or a group has no file.

## Known limits

- **Toast:** toasts use [Sonner](https://sonner.emilkowal.ski). The one
  `Toaster` (`src/components/ui/sonner.tsx`) is mounted in `App`, outside the
  canvas, and is always at the bottom centre, so the canvas does not compare
  toast placements.
- **Navigation Menu:** give `NavigationMenuContent` a width (for example
  `className="w-max"`). If you do not, the menu panel stays at the first
  size it measures and cuts off its content.
- **Sidebar:**
  - It saves its open state in a `sidebar_state` cookie.
  - All sidebar examples toggle together on Cmd/Ctrl+B.
  - Below 768px, the sidebar becomes a sheet, so its examples look empty.
- **The `d` key** changes the theme everywhere except in text fields. This
  includes letter answers in the Questionnaire.
- **Popups and the canvas zoom:** popups open in the browser's top layer,
  where the canvas transform does not reach. The canvas scales menus,
  selects, popovers, tooltips and the affectUI date, time and color pickers
  by its zoom, so they match their trigger. Dialogs and sheets stay at 100%.
- **affectUI NumberInput:** the field sizes itself to its value in `ch`
  units, so a value with a wide glyph (for example `25%`) can be cut off.
