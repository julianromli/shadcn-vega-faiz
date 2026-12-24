---
version: alpha
name: Vega Design System
description: A tactile, quiet shadcn/ui system. Soft grey ground, white raised surfaces, one black primary action, one type weight.
colors:
  light:
    background: "#f9f9f9"
    foreground: "#202020"
    card: "#ffffff"
    card-foreground: "#202020"
    popover: "#ffffff"
    popover-foreground: "#202020"
    primary: "#202020"
    primary-foreground: "#fcfcfc"
    secondary: "#ffffff"
    secondary-foreground: "#202020"
    muted: "#f0f0f0"
    muted-foreground: "#646464"
    accent: "rgb(32 32 32 / 0.05)"
    accent-foreground: "#202020"
    destructive: "#ce2c31"
    border: "#d9d9d9"
    input: "#f0f0f0"
    ring: "#838383"
    sidebar: "#f9f9f9"
  dark:
    background: "#080808"
    foreground: "#eeeeee"
    card: "#191919"
    card-foreground: "#eeeeee"
    popover: "#191919"
    popover-foreground: "#eeeeee"
    primary: "#eeeeee"
    primary-foreground: "#111111"
    secondary: "#222222"
    secondary-foreground: "#eeeeee"
    muted: "#222222"
    muted-foreground: "#b4b4b4"
    accent: "rgb(238 238 238 / 0.06)"
    accent-foreground: "#eeeeee"
    destructive: "#ff9592"
    border: "#313131"
    input: "#222222"
    ring: "#7b7b7b"
    sidebar: "#111111"
  dark-raised:
    secondary: "#2a2a2a"
    muted: "#2a2a2a"
    input: "#2a2a2a"
  chart:
    "1": "oklch(0.809 0.105 251.813)"
    "2": "oklch(0.623 0.214 259.815)"
    "3": "oklch(0.546 0.245 262.881)"
    "4": "oklch(0.488 0.243 264.376)"
    "5": "oklch(0.424 0.199 265.638)"
typography:
  page-title:
    fontFamily: Inter Variable
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.03em
  page-title-phone:
    fontFamily: Inter Variable
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.03em
  section-title:
    fontFamily: Inter Variable
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.01em
  card-title:
    fontFamily: Inter Variable
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
  body:
    fontFamily: Inter Variable
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
  caption:
    fontFamily: Inter Variable
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.02em
  code:
    fontFamily: Paper Mono Variable
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  unit: 4px
  label-to-field: 6px
  button-gap: 8px
  field-gap: 28px
  card-padding: 24px
  card-padding-sm: 16px
  dialog-padding: 20px
  column-form: 440px
  column-read: 800px
  column-data: 1200px
motion:
  hover:
    duration: 150ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  popup-enter:
    duration: 150ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  popup-exit:
    duration: 120ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  dialog-enter:
    duration: 240ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  dialog-exit:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.primary-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 12px
  button-outline:
    backgroundColor: "{colors.light.secondary}"
    textColor: "{colors.light.secondary-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 12px
  button-destructive:
    backgroundColor: "{colors.light.secondary}"
    textColor: "{colors.light.destructive}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 12px
  field:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 32px
  card:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.card-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 24px
  badge:
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    height: 20px
  tooltip:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.primary-foreground}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
---

# Vega Design System

Everything an agent needs to build UI in this system. Token names above are the CSS variables in `src/index.css`: `colors.light.card` is `--card`, used as `bg-card`.

- Live catalog: https://shadcn.faizintifada.com
- Source: https://github.com/julianromli/shadcn-vega-faiz
- Raw files: `https://raw.githubusercontent.com/julianromli/shadcn-vega-faiz/main/<path>`

## Overview

Physical but quiet. White surfaces sit on a soft grey ground, raised by a fine ring and a crisp 1px drop. One black button says what to do next. Hierarchy comes from size and ink, never from bold text or colour.

**Stack:** React 19, TypeScript, Tailwind CSS 4, UI SDK (`@ui-sdk/react`) primitives, Hugeicons, Motion, Sonner.

**Use the real components.** If the project is React, copy them instead of imitating them:

1. Start from a React + Vite + Tailwind 4 project where `@/*` resolves to `src/*`.
2. Copy `src/index.css`, `src/components/ui`, `src/components/theme-provider.tsx`, `src/lib` and `src/hooks` from the repository. The `src/catalog` folder is only the docs site.
3. Install the packages listed under `dependencies` in the repository's `package.json`.
4. Import `index.css` once, wrap the app in `ThemeProvider`, and mount one `Toaster` from `@/components/ui/sonner`.

To take a single component, copy its file, every `@/` file it imports, and `src/index.css`. These components are restyled, so `npx shadcn add button` gives the stock look, not this one.

**Not React?** Use the tokens above with the shadow, field and motion recipes below.

## Colors

Always use a role, never a raw hex or a `gray-*` class. Dark mode is the same roles with other values, under a `.dark` class on `<html>`, so components need no `dark:` overrides for role colours.

- **background**: the page ground.
- **card**, **popover**: raised surfaces and floating ones. White in light.
- **muted**: a well sunk into a surface, such as a tab track.
- **accent**: the hover fill of a row or ghost button. Translucent, so it works on any surface.
- **foreground**: titles, values, labels.
- **muted-foreground**: descriptions, hints, table cells. The lightest text allowed: 5.19:1 or better on every light surface.
- **primary**: the one main action, and checked controls.
- **secondary**: the fill of raised white buttons. It is not a grey fill.
- **destructive**: error messages and the text of destructive buttons.
- **border**: hairlines, drawn at 0.5px (`border-b-[0.5px]`).
- **ring**: the 2px focus outline.
- **chart**: data series only.

**Dark raise:** inside a card, table or popup, `secondary`, `muted` and `input` take the `dark-raised` values so controls still read as raised. `index.css` does this by itself.

**Status** has no CSS variables. Use `Badge` and `Alert` with `variant="success" | "warning" | "info" | "destructive"`. Outside React, their Tailwind colours are:

| Status | Light fill / text | Dark badge fill / text |
| --- | --- | --- |
| success | `green-50` / `green-700` | `green-950` / `green-300` |
| warning | `amber-50` / `amber-800` | `amber-950` / `amber-300` |
| info | `blue-50` / `blue-700` | `blue-950` / `blue-300` |
| destructive | `red-50` / `red-700` | `red-950` / `red-300` |

## Typography

One weight everywhere: Inter Medium (`font-medium`, already set on `body`). Load Inter with its optical-size axis.

| Style | Class | Use |
| --- | --- | --- |
| page-title | `text-5xl/[1.08] tracking-[-0.03em]` | Marketing or docs page title; `text-4xl/[1.15]` on phones |
| section-title | `text-2xl tracking-[-0.01em]` | App screen title, section heading |
| card-title | `text-base` | Card, dialog and empty-state titles |
| body | `text-sm` | Body, buttons, fields, menus, tables |
| caption | `text-xs` | Badges, hints, field errors, metadata |
| code | `font-mono text-xs` | Code, keys, IDs. Inline `<code>` is 0.95em by itself |

- `text-sm` is 13px and `text-xs` is 11px here, not Tailwind's 14 and 12.
- Titles use `text-balance`, descriptions `text-pretty`, columns of numbers `tabular-nums`.
- Links inside text use the `link-underline` utility.

## Layout

- 4px grid: 4 to 8px inside a control, 12 to 16px between items, 24 to 32px between sections.
- Column width by page type: 440px for a form or flow, 800px to read, 1200px for data.
- A section's actions sit at the right of its title, above the data they act on. Paging goes below the data, outside its card.
- In a form or dialog footer, actions align right with Cancel first and the confirm last. On phones they stack at full width with the confirm on top.
- Below 768px, use 20px gutters. Nothing may depend on hover.
- Touch targets are 44px. The `hit-area` utility adds an invisible one to a small, positioned control.

## Elevation & Depth

Every raised thing is a ring plus a crisp drop. In dark, the ring becomes one solid 0.5px outline and the drop is black. Use the utility that belongs to the surface:

| Utility | Surface | Light | Dark |
| --- | --- | --- | --- |
| `shadow-button` | Outline and secondary buttons | `0 1px 2px 0 rgb(32 32 32 / .12), 0 0 0 1px rgb(32 32 32 / .08)` | `0 0 0 .5px color-mix(in oklab, var(--secondary) 88%, white), 0 1px 2px 0 rgb(0 0 0 / .5)` |
| `shadow-primary` | Primary button | `inset 0 1px 0 0 rgb(255 255 255 / .12), 0 1px 2px 0 rgb(32 32 32 / .16)` | `0 0 0 .5px var(--primary), 0 1px 2px 0 rgb(0 0 0 / .5)` |
| `shadow-badge` | Status badges | `0 1px 2px 0 color-mix(in srgb, currentColor 16%, transparent), 0 0 0 1px color-mix(in srgb, currentColor 14%, transparent)` | `0 0 0 .5px color-mix(in srgb, currentColor 34%, #000), 0 1px 2px 0 rgb(0 0 0 / .5)` |
| `shadow-table` | Tables, with a 0.5px border | `0 1px 2px 0 rgb(32 32 32 / .12)` | `0 1px 2px 0 rgb(0 0 0 / .5)` |
| `shadow-card` | Cards | `0 0 0 1px rgb(32 32 32 / .07), 0 1px 2px 0 rgb(32 32 32 / .12), 0 3px 4px -2px rgb(32 32 32 / .08)` | `0 0 0 .5px #3a3a3a, 0 1px 2px 0 rgb(0 0 0 / .5), 0 3px 4px -2px rgb(0 0 0 / .4)` |
| `shadow-menu` | Menus, popovers, toasts | `0 0 0 1px rgb(32 32 32 / .08), 0 1px 2px 0 rgb(32 32 32 / .12), 0 4px 8px -4px rgb(32 32 32 / .16)` | `0 0 0 .5px #484848, 0 1px 2px 0 rgb(0 0 0 / .5), 0 4px 8px -4px rgb(0 0 0 / .5)` |
| `shadow-modal` | Dialogs, sheets | `0 0 0 1px rgb(32 32 32 / .07), 0 1px 2px 0 rgb(32 32 32 / .14), 0 6px 8px -4px rgb(32 32 32 / .14)` | `0 0 0 .5px #484848, 0 1px 2px 0 rgb(0 0 0 / .5), 0 6px 8px -4px rgb(0 0 0 / .5)` |

The backdrop behind a dialog is black at 30% in light and 90% in dark, with a 2px blur.

**Fields** use `field-surface`: the card fill with a hairline edge.

- Light rest: `0 0 0 .5px rgb(0 0 0 / .08), 0 1px 1px -1px rgb(0 0 0 / .1), 0 1px 2px 0 rgb(0 0 0 / .05)`.
- Light focus: `0 0 0 1px rgb(0 0 0 / .28), 0 1px 2px 0 rgb(0 0 0 / .06)`, with no ring.
- Dark rest: `0 0 0 .5px rgb(255 255 255 / .14), 0 1px 2px 0 rgb(0 0 0 / .4)`; on focus the edge is 1px at 30%.
- Error: a 1px edge of `destructive` at 55% (50% in dark).

## Shapes

- `rounded-sm` (4px): menu items, checkboxes.
- `rounded-md` (6px): buttons, fields, tooltips.
- `rounded-lg` (8px): cards, tables, menus, dialogs.
- `rounded-full`: badges, avatars, switches.
- Where padding is smaller than the outer radius, the inner radius is the outer radius minus the padding.

## Motion

- Everything the user causes uses `ease-out`, set here to `cubic-bezier(0.23, 1, 0.32, 1)`.
- Buttons press to `scale(0.97)`; smaller ones squeeze more.
- Menus, popovers and tooltips grow from 97% scale with a fade, from their trigger. Dialogs rise 16px with a 4px blur.
- Popups animate with transitions on `data-starting-style` and `data-ending-style`, so a quick reopen does not restart them.
- Springs, from `src/lib/motion.ts`: the pill in tabs and toggle groups is `{ bounce: 0.12, duration: 0.4 }`, a switch knob is `{ bounce: 0.2, duration: 0.45 }`.
- With reduced motion, travel, scale and blur become a plain fade.

## Voice & Content Strategy

- Sentence case everywhere. Short, plain sentences.
- Buttons are a verb plus an object: "Create project", "Save changes".
- Loading labels end in a real ellipsis: "Saving…".
- A description explains how something works and does not repeat its title.
- A confirmation names the consequence: "This removes access for 3 members."
- An empty state says what is missing, then what to do.

## Components

Each is `src/components/ui/<name>.tsx`, imported from `@/components/ui/<name>`, with live examples at `/components/<name>` in the catalog. Read the file before using one: parts and props can differ from stock shadcn/ui.

- **Actions:** button, button-group, toggle, toggle-group, badge, kbd, spinner
- **Forms:** text-field, text-area, number-input, tag-input, label, checkbox, radio-group, switch, slider, select, native-select, combobox, otp-input, input-group, field, calendar, date-picker, time-picker, color-picker, rating
- **Display:** alert, card, avatar, item, empty, skeleton, separator, aspect-ratio, table, progress, marker, scroll-area, resizable, carousel, chart, code-block, accordion, collapsible, tabs
- **Overlays:** dialog, alert-dialog, sheet, drawer, popover, hover-card, tooltip, dropdown-menu, context-menu, menubar, command, sonner
- **Navigation:** breadcrumb, pagination, navigation-menu, sidebar
- **Chat:** message, bubble, message-scroller, attachment, trace, questionnaire

**What differs from stock shadcn/ui**

- There is no `Input`, `Textarea` or `InputOTP`. Use `TextField`, `TextArea` and `OtpInput`.
- `TextField`, `TextArea`, `NumberInput`, `TagInput`, `DatePicker` and `TimePicker` take `label`, `hint`, `error` and `optional` as props and draw them. Do not wrap them in `Field`. Use `Field` for `Select`, `Combobox`, `Switch`, `Checkbox` and `RadioGroup`.
- To change the element a part renders, pass `render`, not `asChild`: `<DialogTrigger render={<Button />}>Edit</DialogTrigger>`.
- Icons are Hugeicons: `<HugeiconsIcon icon={Key01Icon} strokeWidth={2} />`. In a button, add `data-icon="inline-start"` or `"inline-end"` to an icon beside a label.
- `AlertDialogAction` does not close the dialog. Control `open` and close it when the action succeeds.

**Choosing a button**

| Role | Use |
| --- | --- |
| `<Button>` | The next step. At most one per surface |
| `variant="outline"` | Any other action, including Cancel. `secondary` looks the same |
| `variant="ghost"` | Quiet actions in toolbars, and icon buttons |
| `variant="destructive"` | Opens a destructive flow: white with red text |
| `<AlertDialogAction variant="destructive">` | The final confirm, the only solid red button |

Sizes: `xs` 24px, `sm` 32px, default 36px, `lg` 40px, and `icon-xs`, `icon-sm`, `icon`, `icon-lg` for icon-only buttons, which need an `aria-label`. Fields are 28, 32 and 36px (`sm`, `md`, `lg`).

**A settings card**

```tsx
<Card>
  <CardHeader>
    <CardTitle>General</CardTitle>
    <CardDescription>The project’s name and how it deploys.</CardDescription>
  </CardHeader>
  <CardContent>
    <FieldGroup>
      <TextField
        label="Project name"
        hint="Used in URLs and the dashboard."
        defaultValue="acme-storefront"
      />
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="auto-deploy">Deploy on every push</FieldLabel>
          <FieldDescription>Turn off to deploy only by hand.</FieldDescription>
        </FieldContent>
        <Switch id="auto-deploy" defaultChecked />
      </Field>
    </FieldGroup>
  </CardContent>
  <CardFooter className="justify-end gap-2">
    <Button variant="outline">Discard</Button>
    <Button>Save changes</Button>
  </CardFooter>
</Card>
```

A full screen: `src/catalog/pages/foundations/example-screen.tsx`, live at `/foundations/example-screen`.

## Do's and Don'ts

- Do build from existing components first, and use `className` on them for layout only (width, margin, flex).
- Do keep one primary button per surface. Don't make a destructive action the primary.
- Do use colour for status only. Don't use it for emphasis or decoration.
- Don't use bold for hierarchy. Go up a size, or use `muted-foreground` for the quieter text.
- Don't add gradients, glows, or large soft shadows such as `shadow-lg`. Use the seven utilities.
- Don't put a border on something that already has a shadow ring. It draws a double edge.
- Don't use a grey filled button in light mode. Secondary actions are white and raised.
- Don't use `transition-all`, `ease-in`, or scaling from 0.
- Don't show a toast for a copy. The copy icon turns into a tick.
- Don't use placeholder text as the only label of a field.
- Do check both themes, a phone width, and long content before calling a screen done.
