// The component list for the catalog: one entry per file in
// src/components/ui, keyed by file name, which is also the page's slug
// (/components/<slug>). The sidebar, the overview and the routes all read
// this list, and the check at the bottom compares it with the files.

import type * as React from "react"

import {
  BadgeExamples,
  ButtonExamples,
  ButtonGroupExamples,
  KbdExamples,
  SpinnerExamples,
  ToggleExamples,
  ToggleGroupExamples,
} from "@/catalog/examples/actions"
import {
  AttachmentExamples,
  BubbleExamples,
  MessageExamples,
  MessageScrollerExamples,
  QuestionnaireExamples,
  TraceExamples,
} from "@/catalog/examples/chat"
import { ChartExamples, CodeBlockExamples } from "@/catalog/examples/data"
import {
  AccordionExamples,
  AlertExamples,
  AspectRatioExamples,
  AvatarExamples,
  CardExamples,
  CarouselExamples,
  CollapsibleExamples,
  EmptyExamples,
  ItemExamples,
  MarkerExamples,
  ProgressExamples,
  ResizableExamples,
  ScrollAreaExamples,
  SeparatorExamples,
  SkeletonExamples,
  TableExamples,
  TabsExamples,
} from "@/catalog/examples/display"
import {
  ColorPickerExamples,
  DatePickerExamples,
  NumberInputExamples,
  OtpInputExamples,
  RatingExamples,
  TagInputExamples,
  TextAreaExamples,
  TextFieldExamples,
  TimePickerExamples,
} from "@/catalog/examples/fields"
import {
  CalendarExamples,
  CheckboxExamples,
  ComboboxExamples,
  FieldExamples,
  InputGroupExamples,
  LabelExamples,
  NativeSelectExamples,
  RadioGroupExamples,
  SelectExamples,
  SliderExamples,
  SwitchExamples,
} from "@/catalog/examples/forms"
import {
  BreadcrumbExamples,
  NavigationMenuExamples,
  PaginationExamples,
  SidebarExamples,
} from "@/catalog/examples/navigation"
import {
  AlertDialogExamples,
  CommandExamples,
  ContextMenuExamples,
  DialogExamples,
  DrawerExamples,
  DropdownMenuExamples,
  HoverCardExamples,
  MenubarExamples,
  PopoverExamples,
  SheetExamples,
  ToastExamples,
  TooltipExamples,
} from "@/catalog/examples/overlays"

export const categories = [
  "Actions",
  "Forms",
  "Display",
  "Overlays",
  "Navigation",
  "Chat",
] as const

export type Category = (typeof categories)[number]

type Entry = {
  title: string
  category: Category
  // One sentence, shown under the page title and on the overview card.
  description: string
  Examples: React.ComponentType
}

const entries = {
  // Actions
  button: {
    title: "Button",
    category: "Actions",
    description: "Starts an action, like saving a form or opening a dialog.",
    Examples: ButtonExamples,
  },
  "button-group": {
    title: "Button Group",
    category: "Actions",
    description: "Joins related buttons and fields into one control.",
    Examples: ButtonGroupExamples,
  },
  toggle: {
    title: "Toggle",
    category: "Actions",
    description: "A button that stays on or off, like bold in a text editor.",
    Examples: ToggleExamples,
  },
  "toggle-group": {
    title: "Toggle Group",
    category: "Actions",
    description: "A set of toggles where one or several can be on.",
    Examples: ToggleGroupExamples,
  },
  badge: {
    title: "Badge",
    category: "Actions",
    description: "A short label for a status, a count or a category.",
    Examples: BadgeExamples,
  },
  kbd: {
    title: "Kbd",
    category: "Actions",
    description: "Shows a key or a keyboard shortcut.",
    Examples: KbdExamples,
  },
  spinner: {
    title: "Spinner",
    category: "Actions",
    description: "Shows that something is loading when progress is unknown.",
    Examples: SpinnerExamples,
  },
  // Forms
  "text-field": {
    title: "Text Field",
    category: "Forms",
    description: "Takes one line of text, like a name or a domain.",
    Examples: TextFieldExamples,
  },
  "text-area": {
    title: "Text Area",
    category: "Forms",
    description: "Takes text that can run over several lines.",
    Examples: TextAreaExamples,
  },
  "number-input": {
    title: "Number Input",
    category: "Forms",
    description: "Takes a number, with steppers and limits.",
    Examples: NumberInputExamples,
  },
  "tag-input": {
    title: "Tag Input",
    category: "Forms",
    description: "Collects a list of short values as removable tags.",
    Examples: TagInputExamples,
  },
  label: {
    title: "Label",
    category: "Forms",
    description: "Names a control and focuses it when clicked.",
    Examples: LabelExamples,
  },
  checkbox: {
    title: "Checkbox",
    category: "Forms",
    description: "Turns one option on or off, or picks several from a list.",
    Examples: CheckboxExamples,
  },
  "radio-group": {
    title: "Radio Group",
    category: "Forms",
    description: "Picks exactly one option from a short, visible list.",
    Examples: RadioGroupExamples,
  },
  switch: {
    title: "Switch",
    category: "Forms",
    description: "Turns a setting on or off, and the change applies at once.",
    Examples: SwitchExamples,
  },
  slider: {
    title: "Slider",
    category: "Forms",
    description: "Picks a value or a range by dragging along a track.",
    Examples: SliderExamples,
  },
  select: {
    title: "Select",
    category: "Forms",
    description: "Picks one option from a list in a popup.",
    Examples: SelectExamples,
  },
  "native-select": {
    title: "Native Select",
    category: "Forms",
    description: "The browser's own select, styled like the other fields.",
    Examples: NativeSelectExamples,
  },
  combobox: {
    title: "Combobox",
    category: "Forms",
    description: "Picks from a long list by typing to filter it.",
    Examples: ComboboxExamples,
  },
  "otp-input": {
    title: "OTP Input",
    category: "Forms",
    description: "Takes a one-time code, one character per cell.",
    Examples: OtpInputExamples,
  },
  "input-group": {
    title: "Input Group",
    category: "Forms",
    description: "A field with text, icons or buttons attached to its edges.",
    Examples: InputGroupExamples,
  },
  field: {
    title: "Field",
    category: "Forms",
    description: "Lays out a control with its label, help text and error.",
    Examples: FieldExamples,
  },
  calendar: {
    title: "Calendar",
    category: "Forms",
    description: "A month grid for picking a date or a range of dates.",
    Examples: CalendarExamples,
  },
  "date-picker": {
    title: "Date Picker",
    category: "Forms",
    description: "A date field with a calendar in a popup.",
    Examples: DatePickerExamples,
  },
  "time-picker": {
    title: "Time Picker",
    category: "Forms",
    description: "A field for a time of day.",
    Examples: TimePickerExamples,
  },
  "color-picker": {
    title: "Color Picker",
    category: "Forms",
    description: "Picks a colour from swatches, a canvas or a hex value.",
    Examples: ColorPickerExamples,
  },
  rating: {
    title: "Rating",
    category: "Forms",
    description: "Gives a score out of five stars.",
    Examples: RatingExamples,
  },
  // Display
  alert: {
    title: "Alert",
    category: "Display",
    description: "A message in the page that needs the reader's attention.",
    Examples: AlertExamples,
  },
  card: {
    title: "Card",
    category: "Display",
    description: "A raised surface that groups content about one subject.",
    Examples: CardExamples,
  },
  avatar: {
    title: "Avatar",
    category: "Display",
    description: "A person's picture, or their initials when there is none.",
    Examples: AvatarExamples,
  },
  item: {
    title: "Item",
    category: "Display",
    description: "A row with media, a title, a description and actions.",
    Examples: ItemExamples,
  },
  empty: {
    title: "Empty",
    category: "Display",
    description: "Explains why a view has nothing in it and what to do next.",
    Examples: EmptyExamples,
  },
  skeleton: {
    title: "Skeleton",
    category: "Display",
    description: "Holds the shape of content while it loads.",
    Examples: SkeletonExamples,
  },
  separator: {
    title: "Separator",
    category: "Display",
    description: "A hairline between groups of content.",
    Examples: SeparatorExamples,
  },
  "aspect-ratio": {
    title: "Aspect Ratio",
    category: "Display",
    description: "Keeps media at a fixed shape at any width.",
    Examples: AspectRatioExamples,
  },
  table: {
    title: "Table",
    category: "Display",
    description: "Rows and columns of data to compare.",
    Examples: TableExamples,
  },
  progress: {
    title: "Progress",
    category: "Display",
    description: "Shows how much of a task is done.",
    Examples: ProgressExamples,
  },
  marker: {
    title: "Marker",
    category: "Display",
    description: "A small label with an icon that marks a point in a list.",
    Examples: MarkerExamples,
  },
  "scroll-area": {
    title: "Scroll Area",
    category: "Display",
    description: "A scrolling region with a thin, styled scrollbar.",
    Examples: ScrollAreaExamples,
  },
  resizable: {
    title: "Resizable",
    category: "Display",
    description: "Panels that the reader resizes by dragging a handle.",
    Examples: ResizableExamples,
  },
  carousel: {
    title: "Carousel",
    category: "Display",
    description: "Shows a row of slides one at a time.",
    Examples: CarouselExamples,
  },
  chart: {
    title: "Chart",
    category: "Display",
    description: "Recharts charts that take their colours from the theme.",
    Examples: ChartExamples,
  },
  "code-block": {
    title: "Code Block",
    category: "Display",
    description: "Highlighted code with line numbers and a copy button.",
    Examples: CodeBlockExamples,
  },
  accordion: {
    title: "Accordion",
    category: "Display",
    description: "Stacked sections that open one at a time.",
    Examples: AccordionExamples,
  },
  collapsible: {
    title: "Collapsible",
    category: "Display",
    description: "Shows and hides one section of content.",
    Examples: CollapsibleExamples,
  },
  tabs: {
    title: "Tabs",
    category: "Display",
    description: "Switches between views that share one place on the page.",
    Examples: TabsExamples,
  },
  // Overlays
  dialog: {
    title: "Dialog",
    category: "Overlays",
    description: "A window over the page for a short, focused task.",
    Examples: DialogExamples,
  },
  "alert-dialog": {
    title: "Alert Dialog",
    category: "Overlays",
    description: "Asks the reader to confirm an action before it happens.",
    Examples: AlertDialogExamples,
  },
  sheet: {
    title: "Sheet",
    category: "Overlays",
    description: "A panel that slides in from an edge of the screen.",
    Examples: SheetExamples,
  },
  drawer: {
    title: "Drawer",
    category: "Overlays",
    description: "A panel that rises from the bottom and drags closed.",
    Examples: DrawerExamples,
  },
  popover: {
    title: "Popover",
    category: "Overlays",
    description: "Rich content in a popup next to its trigger.",
    Examples: PopoverExamples,
  },
  "hover-card": {
    title: "Hover Card",
    category: "Overlays",
    description: "A preview of a link's target, shown on hover.",
    Examples: HoverCardExamples,
  },
  tooltip: {
    title: "Tooltip",
    category: "Overlays",
    description: "A short label for a control, shown on hover or focus.",
    Examples: TooltipExamples,
  },
  "dropdown-menu": {
    title: "Dropdown Menu",
    category: "Overlays",
    description: "A list of actions that opens from a button.",
    Examples: DropdownMenuExamples,
  },
  "context-menu": {
    title: "Context Menu",
    category: "Overlays",
    description: "A list of actions that opens on right-click.",
    Examples: ContextMenuExamples,
  },
  menubar: {
    title: "Menubar",
    category: "Overlays",
    description: "A row of menus, like the one at the top of a desktop app.",
    Examples: MenubarExamples,
  },
  command: {
    title: "Command",
    category: "Overlays",
    description: "A searchable list of commands, on its own or in a dialog.",
    Examples: CommandExamples,
  },
  sonner: {
    title: "Sonner",
    category: "Overlays",
    description: "Toasts: short messages that confirm what just happened.",
    Examples: ToastExamples,
  },
  // Navigation
  breadcrumb: {
    title: "Breadcrumb",
    category: "Navigation",
    description: "Shows where the page sits and links back up the path.",
    Examples: BreadcrumbExamples,
  },
  pagination: {
    title: "Pagination",
    category: "Navigation",
    description: "Moves between pages of a long list.",
    Examples: PaginationExamples,
  },
  "navigation-menu": {
    title: "Navigation Menu",
    category: "Navigation",
    description: "Top-level site links with panels that open on hover.",
    Examples: NavigationMenuExamples,
  },
  sidebar: {
    title: "Sidebar",
    category: "Navigation",
    description: "The app's main navigation, in a column at the side.",
    Examples: SidebarExamples,
  },
  // Chat
  message: {
    title: "Message",
    category: "Chat",
    description: "One turn in a conversation, with its author and actions.",
    Examples: MessageExamples,
  },
  bubble: {
    title: "Bubble",
    category: "Chat",
    description: "The body of a chat message, with optional reactions.",
    Examples: BubbleExamples,
  },
  "message-scroller": {
    title: "Message Scroller",
    category: "Chat",
    description: "Scrolls a conversation and keeps the newest message in view.",
    Examples: MessageScrollerExamples,
  },
  attachment: {
    title: "Attachment",
    category: "Chat",
    description:
      "A file or image attached to a message, with its upload state.",
    Examples: AttachmentExamples,
  },
  trace: {
    title: "Trace",
    category: "Chat",
    description: "The steps an assistant took, each with its status.",
    Examples: TraceExamples,
  },
  questionnaire: {
    title: "Questionnaire",
    category: "Chat",
    description: "Asks the reader a question with options to pick from.",
    Examples: QuestionnaireExamples,
  },
} as const satisfies Record<string, Entry>

export type ComponentSlug = keyof typeof entries

export type ComponentEntry = Entry & { slug: ComponentSlug }

export const components: readonly ComponentEntry[] = (
  Object.keys(entries) as ComponentSlug[]
).map((slug) => ({ slug, ...entries[slug] }))

export function isComponentSlug(value: string): value is ComponentSlug {
  return Object.hasOwn(entries, value)
}

export function getComponent(slug: ComponentSlug): ComponentEntry {
  return { slug, ...entries[slug] }
}

// Development check: every file in src/components/ui must have an entry,
// and every entry must name a file that exists. The type check cannot list
// files, so this runs in the browser during development only.
if (import.meta.env.DEV) {
  const files = Object.keys(import.meta.glob("../components/ui/*.tsx")).map(
    (path) => path.replace(/^.*\/(.+)\.tsx$/, "$1")
  )
  const listed = new Set<string>(Object.keys(entries))
  const missing = files.filter((file) => !listed.has(file))
  const unknown = [...listed].filter((name) => !files.includes(name))

  if (missing.length > 0 || unknown.length > 0) {
    console.error(
      `[component catalog] Coverage mismatch. Files without a page: ${
        missing.join(", ") || "none"
      }. Pages without a file: ${unknown.join(", ") || "none"}.`
    )
  }
}
