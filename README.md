# shadcn-vega-faiz

A component catalog for the shadcn/ui "vega" style, laid out like a design
system's docs: a sidebar, one page per component, and foundation pages for
the tokens. All 68 components in `src/components/ui` have a page. Every
example is the live component: you can click it, type in it, and open its
popups.

![The overview page: a card for each component with a live thumbnail](docs/catalog-overview.png)

![The Text Field page: one section per prop, each example labelled with its prop value](docs/catalog-component.png)

**Building with an AI agent?** Give it this repository or
https://shadcn.faizintifada.com. [`DESIGN.md`](DESIGN.md) holds every token
and rule in one file, and [`llms.txt`](llms.txt) links to the source of each
component.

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
  dialogs are white. Controls have 6px corners; cards and overlays have 8px
  corners.
- **Type:** Inter with its optical-size axis, in one weight (Inter Medium,
  `font-medium`; the other weight names keep their real values). Body and
  controls are 13/20; captions (`text-xs`) are 11/16 with +0.02em tracking,
  and the affectUI field hints follow them. Code, keys and values use
  [Paper Mono](https://paper.design/mono) (`--font-mono`); inline `<code>`
  is 0.95em of the text around it. `font-synthesis: none` stops fake
  italics, and an `Inter Fallback` face matched to Inter's metrics keeps
  lines in place while the font loads. Links in text use the
  `link-underline` utility.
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
  11/16 message is red. Other controls show a 2px focus ring.
- **Text inputs and pickers** come from
  [affectUI](https://github.com/flohoeller/affectui), in its "clean" style:
  TextField, TextArea, OtpInput, NumberInput, TagInput, DatePicker,
  TimePicker, ColorPicker and Rating. Each one is a single file with its
  own CSS. `src/index.css` maps affectUI's `--aui-*` variables to the theme,
  so they follow light and dark and use the grey focus colour, and overrides
  a few of their type values so they sit on the system's scale: caption
  size, OTP digit weight, tag chip size, the Color Picker's hex value, and
  16px tappable text on touch screens. It also fixes a TextField prefix made
  only of punctuation (`./`), which affectUI renders reversed (`/.`). The
  files themselves are kept identical to affectUI (an ESLint override in `eslint.config.js` turns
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
    in the right place inside a scaled thumbnail too.
  - The switch knob springs between the ends of its track.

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

## Use the catalog

| Page                       | What it shows                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `/`                        | Overview: a card for each component with a live, non-interactive thumbnail.                             |
| `/components/<name>`       | One component. Each section compares one prop; the label under each example shows the prop value.      |
| `/foundations/colors`      | Each text role on each surface, with its contrast measured from the rendered text.                      |
| `/foundations/typography`  | Each text style, with the typeface, size and line height read from the page.                            |
| `/foundations/shape`       | Radii, a field and button nested in a card, and the seven shadows on their surfaces.                     |
| `/foundations/motion`      | One tile per duration and easing, plus the springs. Tiles play only when pressed.                        |
| `/foundations/example-screen` | A project settings screen built only from the system's components.                                  |

- `<name>` is the file name in `src/components/ui`, for example
  `/components/button-group`. Any other name shows the 404 page.
- The layout follows Geist's docs: one centred column with hairline edges,
  a header band (name, search, source, theme), the sidebar beside the page, and
  every page section in its own band.
- Press ⌘K (Ctrl+K) or the search field in the header to jump to any page.
  Below 768px the sidebar opens as a sheet from the button at the top left.
- The GitHub button at the top right opens this repository.
- The switch beside it picks the system, light or dark theme.
- Every number on a foundation page (a hex value, a contrast ratio, a size,
  a duration) is measured from a rendered element, so the pages follow the
  tokens when they change.

### Deploying

A push to `main` builds and deploys the site to Cloudflare Workers, with the
settings in `wrangler.jsonc`. The catalog is a single-page app with real
URLs, so the host must serve `index.html` for every path;
`not_found_handling` does that. Another host needs its own SPA fallback, or
opening `/components/button` directly returns a 404.

### Files for AI agents

`DESIGN.md` and `llms.txt` live in the root. `public/` links to them, so the
site serves the same files at `/DESIGN.md` and `/llms.txt`. Both are written
by hand from `src/index.css` and `src/catalog/registry.ts`: update them when
a token changes or a component is added.

## Project structure

```text
DESIGN.md                      The design system in one file, for AI agents
llms.txt                       Index of every component's source, for AI agents
src/
├── App.tsx                    Mounts the router
├── catalog/
│   ├── router.tsx             Routes (TanStack Router, code-based)
│   ├── shell.tsx              Frame, header, ⌘K search, theme switch, sidebar, local links
│   ├── registry.ts            One entry per component file: title, category, description, examples
│   ├── foundations.ts         The foundation pages
│   ├── covers.tsx             The overview thumbnails, one per component
│   ├── frame.tsx              Sections (Comparison) and examples (Slot)
│   ├── measure.ts             Reads colours, contrast and sizes from the page
│   ├── variants.ts            The variant list
│   ├── examples/              Example code and local sample data
│   └── pages/                 Overview, component page, foundation pages, 404
├── components/
│   ├── theme-provider.tsx
│   └── ui/                    The shadcn/ui components
├── hooks/
├── lib/
│   ├── motion.ts              Spring and easing values
│   └── sliding-pill.tsx       The sliding selection pill (tabs, toggles)
└── index.css                  Theme and type tokens, shadow and link utilities, affectUI overrides
```

The catalog only uses the components. The components do not import catalog
code, and the catalog does not change them.

## Add a component

1. Add the component:

   ```bash
   npx shadcn@latest add <name>
   ```

2. The new file comes in the stock shadcn style. Restyle it to match the
   [design system](#design-system): use the shadow utilities and not
   borders, and use transitions (not keyframes) for popups.
3. Write its examples in a file in `src/catalog/examples/`, one
   `Comparison` per prop.
4. Add an entry for it in `src/catalog/registry.ts`: title, category,
   one-sentence description and examples. The key is the file name, for
   example `"button-group"`, and it becomes the page's URL.
5. Add a thumbnail for it in `src/catalog/covers.tsx`. The type check
   fails until you do.
6. If the component has variants, add them to `src/catalog/variants.ts`
   with `every<...>()`.
7. Add it to `DESIGN.md` (the list under Components) and `llms.txt`.

### Coverage checks

- `bun run typecheck` fails when a list in `variants.ts` does not have all
  the values that the component supports. The error names the missing
  values.
- In development, the browser console shows an error when a file in
  `src/components/ui` has no entry in `registry.ts`, or an entry has no
  file.

## Known limits

- **Toast:** toasts use [Sonner](https://sonner.emilkowal.ski). The one
  `Toaster` (`src/components/ui/sonner.tsx`) is mounted in the catalog
  shell and is always at the bottom centre, so the Sonner page does not
  compare toast placements.
- **Navigation Menu:** give `NavigationMenuContent` a width (for example
  `className="w-max"`). If you do not, the menu panel stays at the first
  size it measures and cuts off its content.
- **Sidebar:**
  - It saves its open state in a `sidebar_state` cookie.
  - The catalog's own sidebar and all sidebar examples toggle together on
    Cmd/Ctrl+B.
  - Below 768px, the sidebar becomes a sheet, so its examples look empty.
- **The `d` key** changes the theme everywhere except in text fields. This
  includes letter answers in the Questionnaire.
- **Message Scroller in a thumbnail:** its items use
  `content-visibility: auto`, which Chrome never paints inside an `inert`
  element. The overview thumbnail sets `content-visibility: visible` on its
  items for that reason.
- **affectUI NumberInput:** the field sizes itself to its value in `ch`
  units, so a value with a wide glyph (for example `25%`) can be cut off.
