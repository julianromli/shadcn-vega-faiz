// The variant list for the component catalog. Every list takes its type from
// the component's public props. `every<T>()` makes the type check fail when
// a list leaves out a value the component supports, so a new variant in a
// component shows up as a type error here.
//
// Lists made with `satisfies` instead of `every` show a chosen subset on
// purpose. The reason is next to each one.

import type * as React from "react"
import type { VariantProps } from "class-variance-authority"

import type { AlertDialogContent } from "@/components/ui/alert-dialog"
import type { Alert } from "@/components/ui/alert"
import type { Attachment, AttachmentMedia } from "@/components/ui/attachment"
import type { Avatar } from "@/components/ui/avatar"
import type { badgeVariants } from "@/components/ui/badge"
import type { Bubble, BubbleReactions } from "@/components/ui/bubble"
import type { buttonGroupVariants } from "@/components/ui/button-group"
import type { buttonVariants } from "@/components/ui/button"
import type { Calendar } from "@/components/ui/calendar"
import type { Card } from "@/components/ui/card"
import type { Carousel } from "@/components/ui/carousel"
import type { ChartTooltipContent } from "@/components/ui/chart"
import type { CodeBlock, CodeBlockLine } from "@/components/ui/code-block"
import type { ColorPicker } from "@/components/ui/color-picker"
import type { DatePicker } from "@/components/ui/date-picker"
import type { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import type { Drawer } from "@/components/ui/drawer"
import type { EmptyMedia } from "@/components/ui/empty"
import type { Field, FieldLegend } from "@/components/ui/field"
import type {
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import type { Item, ItemMedia } from "@/components/ui/item"
import type { markerVariants } from "@/components/ui/marker"
import type { Message } from "@/components/ui/message"
import type { MessageScrollerButton } from "@/components/ui/message-scroller"
import type { NativeSelect } from "@/components/ui/native-select"
import type { NavigationMenu } from "@/components/ui/navigation-menu"
import type { NumberInput } from "@/components/ui/number-input"
import type { OtpInput } from "@/components/ui/otp-input"
import type { PopoverContent } from "@/components/ui/popover"
import type { Questionnaire } from "@/components/ui/questionnaire"
import type { Rating } from "@/components/ui/rating"
import type { SelectTrigger } from "@/components/ui/select"
import type { SheetContent } from "@/components/ui/sheet"
import type { Sidebar, SidebarMenuButton } from "@/components/ui/sidebar"
import type { Switch } from "@/components/ui/switch"
import type { Tabs, tabsListVariants } from "@/components/ui/tabs"
import type { TextField } from "@/components/ui/text-field"
import type { TimePicker } from "@/components/ui/time-picker"
import type { ToggleGroup } from "@/components/ui/toggle-group"
import type { toggleVariants } from "@/components/ui/toggle"
import type { TraceLine } from "@/components/ui/trace"

type Prop<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  C extends React.JSXElementConstructor<any>,
  K extends keyof React.ComponentProps<C>,
> = NonNullable<React.ComponentProps<C>[K]>

type Missing<U, L extends readonly unknown[]> = Exclude<U, L[number]>

// Returns the list unchanged. The type check fails, and names the missing
// values, when the list does not hold every value of `U`.
function every<U extends string | number | boolean>() {
  return <const L extends readonly U[]>(
    list: L &
      ([Missing<U, L>] extends [never]
        ? unknown
        : { "missing values": Missing<U, L> })
  ): L => list
}

// Every value the catalog shows. Popup placement uses the four physical
// sides. `start`, `end`, `inline-start` and `inline-end` are
// reading-direction names for left and right, so they are not repeated.
const sides = [
  "top",
  "right",
  "bottom",
  "left",
] as const satisfies readonly Prop<typeof PopoverContent, "side">[]
const aligns = every<Prop<typeof PopoverContent, "align">>()([
  "start",
  "center",
  "end",
])

export const variants = {
  button: {
    variant: every<
      NonNullable<VariantProps<typeof buttonVariants>["variant"]>
    >()(["default", "outline", "secondary", "ghost", "destructive", "link"]),
    // Text sizes and icon-only sizes are shown in separate comparisons.
    size: ["xs", "sm", "default", "lg"] as const satisfies readonly NonNullable<
      VariantProps<typeof buttonVariants>["size"]
    >[],
    iconSize: [
      "icon-xs",
      "icon-sm",
      "icon",
      "icon-lg",
    ] as const satisfies readonly NonNullable<
      VariantProps<typeof buttonVariants>["size"]
    >[],
  },
  buttonGroup: {
    orientation: every<
      NonNullable<VariantProps<typeof buttonGroupVariants>["orientation"]>
    >()(["horizontal", "vertical"]),
  },
  badge: {
    variant: every<
      NonNullable<VariantProps<typeof badgeVariants>["variant"]>
    >()([
      "default",
      "secondary",
      "destructive",
      "outline",
      "ghost",
      "link",
      "success",
      "warning",
      "info",
    ]),
  },
  alert: {
    variant: every<Prop<typeof Alert, "variant">>()([
      "default",
      "destructive",
      "success",
      "warning",
      "info",
    ]),
  },
  toggle: {
    variant: every<
      NonNullable<VariantProps<typeof toggleVariants>["variant"]>
    >()(["default", "outline"]),
    size: every<NonNullable<VariantProps<typeof toggleVariants>["size"]>>()([
      "sm",
      "default",
      "lg",
    ]),
  },
  toggleGroup: {
    orientation: every<Prop<typeof ToggleGroup, "orientation">>()([
      "horizontal",
      "vertical",
    ]),
    // `spacing` takes any number. 0 joins the items; 2 is the default gap.
    spacing: [0, 2] as const satisfies readonly Prop<
      typeof ToggleGroup,
      "spacing"
    >[],
  },
  tabs: {
    listVariant: every<
      NonNullable<VariantProps<typeof tabsListVariants>["variant"]>
    >()(["default", "line"]),
    orientation: every<Prop<typeof Tabs, "orientation">>()([
      "horizontal",
      "vertical",
    ]),
  },
  marker: {
    variant: every<
      NonNullable<VariantProps<typeof markerVariants>["variant"]>
    >()(["default", "separator", "border"]),
  },
  card: {
    size: every<Prop<typeof Card, "size">>()(["default", "sm"]),
  },
  avatar: {
    size: every<Prop<typeof Avatar, "size">>()(["sm", "default", "lg"]),
  },
  switch: {
    size: every<Prop<typeof Switch, "size">>()(["sm", "default"]),
  },
  select: {
    size: every<Prop<typeof SelectTrigger, "size">>()(["sm", "default"]),
  },
  nativeSelect: {
    size: every<Prop<typeof NativeSelect, "size">>()(["sm", "default"]),
  },
  emptyMedia: {
    variant: every<Prop<typeof EmptyMedia, "variant">>()(["default", "icon"]),
  },
  item: {
    variant: every<Prop<typeof Item, "variant">>()([
      "default",
      "outline",
      "muted",
    ]),
    size: every<Prop<typeof Item, "size">>()(["default", "sm", "xs"]),
    mediaVariant: every<Prop<typeof ItemMedia, "variant">>()([
      "default",
      "icon",
      "image",
    ]),
  },
  textField: {
    size: every<Prop<typeof TextField, "size">>()(["sm", "md", "lg"]),
  },
  otpInput: {
    status: every<Prop<typeof OtpInput, "status">>()([
      "idle",
      "verifying",
      "error",
      "success",
    ]),
    align: every<Prop<typeof OtpInput, "align">>()(["start", "center"]),
  },
  numberInput: {
    size: every<Prop<typeof NumberInput, "size">>()(["sm", "md", "lg"]),
  },
  datePicker: {
    size: every<Prop<typeof DatePicker, "size">>()(["sm", "md", "lg"]),
  },
  timePicker: {
    size: every<Prop<typeof TimePicker, "size">>()(["sm", "md", "lg"]),
    hourCycle: every<Prop<typeof TimePicker, "hourCycle">>()([12, 24]),
  },
  colorPicker: {
    size: every<Prop<typeof ColorPicker, "size">>()(["sm", "md"]),
    side: every<Prop<typeof ColorPicker, "side">>()(["bottom", "top"]),
    align: every<Prop<typeof ColorPicker, "align">>()(["start", "end"]),
  },
  rating: {
    variant: every<Prop<typeof Rating, "variant">>()(["stars", "thumbs"]),
    size: every<Prop<typeof Rating, "size">>()(["sm", "md", "lg"]),
  },
  field: {
    orientation: every<Prop<typeof Field, "orientation">>()([
      "vertical",
      "horizontal",
      "responsive",
    ]),
    legendVariant: every<Prop<typeof FieldLegend, "variant">>()([
      "legend",
      "label",
    ]),
  },
  inputGroup: {
    addonAlign: every<Prop<typeof InputGroupAddon, "align">>()([
      "inline-start",
      "inline-end",
      "block-start",
      "block-end",
    ]),
    buttonSize: every<Prop<typeof InputGroupButton, "size">>()([
      "xs",
      "sm",
      "icon-xs",
      "icon-sm",
    ]),
  },
  calendar: {
    captionLayout: every<Prop<typeof Calendar, "captionLayout">>()([
      "label",
      "dropdown",
    ]),
    mode: every<Prop<typeof Calendar, "mode">>()([
      "single",
      "multiple",
      "range",
    ]),
  },
  carousel: {
    orientation: every<Prop<typeof Carousel, "orientation">>()([
      "horizontal",
      "vertical",
    ]),
    align: every<Prop<typeof Carousel, "align">>()(["start", "center", "end"]),
  },
  chart: {
    indicator: every<Prop<typeof ChartTooltipContent, "indicator">>()([
      "dot",
      "line",
      "dashed",
    ]),
  },
  codeBlock: {
    variant: every<Prop<typeof CodeBlock, "variant">>()([
      "default",
      "destructive",
    ]),
    size: every<Prop<typeof CodeBlock, "size">>()(["default", "sm"]),
    lineVariant: every<Prop<typeof CodeBlockLine, "variant">>()([
      "default",
      "added",
      "removed",
      "highlighted",
    ]),
  },
  menuItem: {
    variant: every<Prop<typeof DropdownMenuItem, "variant">>()([
      "default",
      "destructive",
    ]),
  },
  alertDialog: {
    size: every<Prop<typeof AlertDialogContent, "size">>()(["default", "sm"]),
  },
  sheet: {
    side: every<Prop<typeof SheetContent, "side">>()([
      "top",
      "right",
      "bottom",
      "left",
    ]),
  },
  drawer: {
    swipeDirection: every<Prop<typeof Drawer, "swipeDirection">>()([
      "down",
      "up",
      "left",
      "right",
    ]),
  },
  popup: { side: sides, align: aligns },
  navigationMenu: {
    align: every<Prop<typeof NavigationMenu, "align">>()([
      "start",
      "center",
      "end",
    ]),
  },
  sidebar: {
    side: every<Prop<typeof Sidebar, "side">>()(["left", "right"]),
    variant: every<Prop<typeof Sidebar, "variant">>()([
      "sidebar",
      "floating",
      "inset",
    ]),
    collapsible: every<Prop<typeof Sidebar, "collapsible">>()([
      "offcanvas",
      "icon",
      "none",
    ]),
    menuButtonVariant: every<Prop<typeof SidebarMenuButton, "variant">>()([
      "default",
      "outline",
    ]),
    menuButtonSize: every<Prop<typeof SidebarMenuButton, "size">>()([
      "sm",
      "default",
      "lg",
    ]),
  },
  message: {
    align: every<Prop<typeof Message, "align">>()(["start", "end"]),
  },
  messageScroller: {
    direction: every<Prop<typeof MessageScrollerButton, "direction">>()([
      "start",
      "end",
    ]),
  },
  bubble: {
    variant: every<Prop<typeof Bubble, "variant">>()([
      "default",
      "secondary",
      "muted",
      "tinted",
      "outline",
      "ghost",
      "destructive",
    ]),
    align: every<Prop<typeof Bubble, "align">>()(["start", "end"]),
    reactionsSide: every<Prop<typeof BubbleReactions, "side">>()([
      "top",
      "bottom",
    ]),
    reactionsAlign: every<Prop<typeof BubbleReactions, "align">>()([
      "start",
      "end",
    ]),
  },
  attachment: {
    size: every<Prop<typeof Attachment, "size">>()(["default", "sm", "xs"]),
    orientation: every<Prop<typeof Attachment, "orientation">>()([
      "horizontal",
      "vertical",
    ]),
    state: every<Prop<typeof Attachment, "state">>()([
      "idle",
      "uploading",
      "processing",
      "error",
      "done",
    ]),
    mediaVariant: every<Prop<typeof AttachmentMedia, "variant">>()([
      "icon",
      "image",
    ]),
  },
  trace: {
    status: every<Prop<typeof TraceLine, "status">>()([
      "running",
      "error",
      "pending",
    ]),
  },
  questionnaire: {
    shortcuts: every<Prop<typeof Questionnaire, "shortcuts">>()([
      "letters",
      "numbers",
    ]),
  },
} as const
