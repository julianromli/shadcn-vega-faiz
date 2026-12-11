import type { CanvasGroupDef } from "@/components/canvas/canvas"
import type { GroupSpan } from "@/components/canvas/layout"
import {
  BadgeExamples,
  ButtonExamples,
  ButtonGroupExamples,
  KbdExamples,
  SpinnerExamples,
  ToggleExamples,
  ToggleGroupExamples,
} from "@/components/canvas/examples/actions"
import {
  AttachmentExamples,
  BubbleExamples,
  MessageExamples,
  MessageScrollerExamples,
  QuestionnaireExamples,
  TraceExamples,
} from "@/components/canvas/examples/chat"
import {
  ChartExamples,
  CodeBlockExamples,
} from "@/components/canvas/examples/data"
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
} from "@/components/canvas/examples/display"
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
} from "@/components/canvas/examples/forms"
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
} from "@/components/canvas/examples/fields"
import {
  BreadcrumbExamples,
  NavigationMenuExamples,
  PaginationExamples,
  SidebarExamples,
} from "@/components/canvas/examples/navigation"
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
} from "@/components/canvas/examples/overlays"

type GroupEntry = Omit<CanvasGroupDef, "id">

// One group per file in src/components/ui, keyed by file name. The keys are
// the coverage list: `UiComponent` is built from them, and the check below
// compares them with the files that exist.
const groupsByComponent = {
  // Actions
  button: { title: "Button", span: 3, Content: ButtonExamples },
  "button-group": {
    title: "Button Group",
    span: 2,
    Content: ButtonGroupExamples,
  },
  toggle: { title: "Toggle", span: 2, Content: ToggleExamples },
  "toggle-group": {
    title: "Toggle Group",
    span: 3,
    Content: ToggleGroupExamples,
  },
  badge: { title: "Badge", span: 3, Content: BadgeExamples },
  kbd: { title: "Kbd", span: 2, Content: KbdExamples },
  spinner: { title: "Spinner", span: 2, Content: SpinnerExamples },
  // Forms
  "text-field": { title: "Text Field", span: 3, Content: TextFieldExamples },
  "text-area": { title: "Text Area", span: 3, Content: TextAreaExamples },
  "number-input": {
    title: "Number Input",
    span: 3,
    Content: NumberInputExamples,
  },
  "tag-input": { title: "Tag Input", span: 3, Content: TagInputExamples },
  label: { title: "Label", span: 2, Content: LabelExamples },
  checkbox: { title: "Checkbox", span: 3, Content: CheckboxExamples },
  "radio-group": { title: "Radio Group", span: 2, Content: RadioGroupExamples },
  switch: { title: "Switch", span: 2, Content: SwitchExamples },
  slider: { title: "Slider", span: 2, Content: SliderExamples },
  select: { title: "Select", span: 2, Content: SelectExamples },
  "native-select": {
    title: "Native Select",
    span: 2,
    Content: NativeSelectExamples,
  },
  combobox: { title: "Combobox", span: 3, Content: ComboboxExamples },
  "otp-input": { title: "OTP Input", span: 3, Content: OtpInputExamples },
  "input-group": { title: "Input Group", span: 3, Content: InputGroupExamples },
  field: { title: "Field", span: 3, Content: FieldExamples },
  calendar: { title: "Calendar", span: 3, Content: CalendarExamples },
  "date-picker": {
    title: "Date Picker",
    span: 3,
    Content: DatePickerExamples,
  },
  "time-picker": {
    title: "Time Picker",
    span: 3,
    Content: TimePickerExamples,
  },
  "color-picker": {
    title: "Color Picker",
    span: 3,
    Content: ColorPickerExamples,
  },
  rating: { title: "Rating", span: 2, Content: RatingExamples },
  // Display
  alert: { title: "Alert", span: 2, Content: AlertExamples },
  card: { title: "Card", span: 3, Content: CardExamples },
  avatar: { title: "Avatar", span: 2, Content: AvatarExamples },
  item: { title: "Item", span: 3, Content: ItemExamples },
  empty: { title: "Empty", span: 2, Content: EmptyExamples },
  skeleton: { title: "Skeleton", span: 2, Content: SkeletonExamples },
  separator: { title: "Separator", span: 1, Content: SeparatorExamples },
  "aspect-ratio": {
    title: "Aspect Ratio",
    span: 2,
    Content: AspectRatioExamples,
  },
  table: { title: "Table", span: 2, Content: TableExamples },
  progress: { title: "Progress", span: 2, Content: ProgressExamples },
  marker: { title: "Marker", span: 2, Content: MarkerExamples },
  "scroll-area": { title: "Scroll Area", span: 2, Content: ScrollAreaExamples },
  resizable: { title: "Resizable", span: 2, Content: ResizableExamples },
  carousel: { title: "Carousel", span: 3, Content: CarouselExamples },
  chart: { title: "Chart", span: 4, Content: ChartExamples },
  "code-block": { title: "Code Block", span: 3, Content: CodeBlockExamples },
  accordion: { title: "Accordion", span: 3, Content: AccordionExamples },
  collapsible: { title: "Collapsible", span: 2, Content: CollapsibleExamples },
  tabs: { title: "Tabs", span: 2, Content: TabsExamples },
  // Overlays
  dialog: { title: "Dialog", span: 2, Content: DialogExamples },
  "alert-dialog": {
    title: "Alert Dialog",
    span: 2,
    Content: AlertDialogExamples,
  },
  sheet: { title: "Sheet", span: 2, Content: SheetExamples },
  drawer: { title: "Drawer", span: 2, Content: DrawerExamples },
  popover: { title: "Popover", span: 2, Content: PopoverExamples },
  "hover-card": { title: "Hover Card", span: 2, Content: HoverCardExamples },
  tooltip: { title: "Tooltip", span: 2, Content: TooltipExamples },
  "dropdown-menu": {
    title: "Dropdown Menu",
    span: 2,
    Content: DropdownMenuExamples,
  },
  "context-menu": {
    title: "Context Menu",
    span: 1,
    Content: ContextMenuExamples,
  },
  menubar: { title: "Menubar", span: 1, Content: MenubarExamples },
  command: { title: "Command", span: 2, Content: CommandExamples },
  sonner: { title: "Sonner", span: 3, Content: ToastExamples },
  // Navigation
  breadcrumb: { title: "Breadcrumb", span: 3, Content: BreadcrumbExamples },
  pagination: { title: "Pagination", span: 2, Content: PaginationExamples },
  "navigation-menu": {
    title: "Navigation Menu",
    span: 3,
    Content: NavigationMenuExamples,
  },
  sidebar: { title: "Sidebar", span: 4, Content: SidebarExamples },
  // Chat
  message: { title: "Message", span: 2, Content: MessageExamples },
  bubble: { title: "Bubble", span: 3, Content: BubbleExamples },
  "message-scroller": {
    title: "Message Scroller",
    span: 2,
    Content: MessageScrollerExamples,
  },
  attachment: { title: "Attachment", span: 4, Content: AttachmentExamples },
  trace: { title: "Trace", span: 3, Content: TraceExamples },
  questionnaire: {
    title: "Questionnaire",
    span: 2,
    Content: QuestionnaireExamples,
  },
} as const satisfies Record<string, GroupEntry & { span: GroupSpan }>

export type UiComponent = keyof typeof groupsByComponent

export const groups: readonly CanvasGroupDef[] = Object.entries(
  groupsByComponent
).map(([id, group]) => ({ id, ...group }))

// Development check: every file in src/components/ui must have a group, and
// every group must name a file that exists. The type check cannot list
// files, so this runs in the browser during development only.
if (import.meta.env.DEV) {
  const files = Object.keys(import.meta.glob("../ui/*.tsx")).map((path) =>
    path.replace(/^.*\/(.+)\.tsx$/, "$1")
  )
  const listed = new Set<string>(Object.keys(groupsByComponent))
  const missing = files.filter((file) => !listed.has(file))
  const unknown = [...listed].filter((name) => !files.includes(name))

  if (missing.length > 0 || unknown.length > 0) {
    console.error(
      `[component canvas] Coverage mismatch. Files without a group: ${
        missing.join(", ") || "none"
      }. Groups without a file: ${unknown.join(", ") || "none"}.`
    )
  }
}
