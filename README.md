# shadcn-vega-faiz

A component canvas for the shadcn/ui "vega" style. The main page (`/`) shows
all 62 components in `src/components/ui` on one canvas. You can pan and zoom
the canvas. Every example is a live component: you can click it, type in it,
and open its popups.

![The Button, Button Group, Combobox, Radio Group and Native Select groups at 57% zoom](docs/canvas-detail.png)

![The full canvas, zoomed out to fit all groups](docs/canvas-overview.png)

Built with React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui, and
[UI SDK](https://ui-sdk.dev).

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
└── lib/
```

The canvas only uses the components. The components do not import canvas
code, and the canvas does not change them.

## Add a component

1. Add the component:

   ```bash
   npx shadcn@latest add <name>
   ```

2. Write its examples in a file in `src/components/canvas/examples/`.
3. Add a group for it in `src/components/canvas/groups.tsx`. The key is the
   file name, for example `"button-group"`.
4. If the component has variants, add them to
   `src/components/canvas/variants.ts` with `every<...>()`.

### Coverage checks

- `bun run typecheck` fails when a list in `variants.ts` does not have all
  the values that the component supports. The error names the missing
  values.
- In development, the browser console shows an error when a file in
  `src/components/ui` has no group, or a group has no file.

## Known limits

- **Toast:** `ToastRegion` is always at the bottom right, so the canvas does
  not compare toast placements.
- **Navigation Menu:** give `NavigationMenuContent` a width (for example
  `className="w-max"`). If you do not, the menu panel stays at the first
  size it measures and cuts off its content.
- **Sidebar:**
  - It saves its open state in a `sidebar_state` cookie.
  - All sidebar examples toggle together on Cmd/Ctrl+B.
  - Below 768px, the sidebar becomes a sheet, so its examples look empty.
- **The `d` key** changes the theme everywhere except in text fields. This
  includes letter answers in the Questionnaire.
