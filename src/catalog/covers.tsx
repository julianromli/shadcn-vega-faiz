// One small cover per component for the catalog's overview cards. Each cover
// renders in a box about 280 × 152, inside an `inert`, pointer-free wrapper
// with overflow hidden. Covers use the real components with short product
// copy, and never open a popup: overlays show their trigger, or the part that
// renders inline.

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  AlertCircleIcon,
  Analytics01Icon,
  ArrowDown01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  DashboardSquare01Icon,
  Delete02Icon,
  Folder01Icon,
  GitBranchIcon,
  Globe02Icon,
  InboxIcon,
  InformationCircleIcon,
  Key01Icon,
  MoreHorizontalIcon,
  Pdf01Icon,
  Rocket01Icon,
  Search01Icon,
  Settings01Icon,
  SparklesIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AlertDialog, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ColorPicker } from "@/components/ui/color-picker"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { NumberInput } from "@/components/ui/number-input"
import { OtpInput } from "@/components/ui/otp-input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Rating } from "@/components/ui/rating"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TagInput } from "@/components/ui/tag-input"
import { TextArea } from "@/components/ui/text-area"
import { TextField } from "@/components/ui/text-field"
import { TimePicker } from "@/components/ui/time-picker"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toggle } from "@/components/ui/toggle"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import type { ComponentSlug } from "@/catalog/registry"
import {
  AVATAR_IMAGE,
  LANDSCAPE_IMAGE,
  invoices,
  people,
  visitors,
} from "@/catalog/examples/fixtures"

// Every date is fixed, so the covers look the same on every day.
const TODAY = new Date(2026, 9, 16)
const SAMPLE_DAY = new Date(2026, 9, 21)

// A large component drawn smaller, so the whole of it reads in the cover.
function Scaled({
  scale,
  children,
}: {
  scale: "0.5" | "0.8" | "0.9"
  children: React.ReactNode
}) {
  return (
    <div
      className="shrink-0 origin-center"
      style={{ transform: `scale(${scale})` }}
    >
      {children}
    </div>
  )
}

const outline = <Button variant="outline" />

const environments = [
  { value: "production", label: "Production" },
  { value: "preview", label: "Preview" },
  { value: "development", label: "Development" },
]

const environmentLabel = (value: unknown) =>
  environments.find((environment) => environment.value === value)?.label ??
  String(value)

const regions = [
  { value: "fra1", label: "Frankfurt" },
  { value: "iad1", label: "Washington" },
  { value: "sfo1", label: "San Francisco" },
]

const regionLabel = (value: unknown) =>
  regions.find((region) => region.value === value)?.label ?? String(value)

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-2)" },
  mobile: { label: "Mobile", color: "var(--chart-4)" },
} satisfies ChartConfig

const CONFIG_CODE = `export default {
  framework: "vite",
  regions: ["fra1"],
}
`

const conversation = [
  { id: "c1", from: "user", text: "Why did the last deploy fail?" },
  { id: "c2", from: "assistant", text: "A missing env var: DATABASE_URL." },
  { id: "c3", from: "user", text: "Add it and redeploy, please." },
  { id: "c4", from: "assistant", text: "Done. The build is running now." },
] as const

const questionnaireItems = [
  {
    name: "target",
    required: true,
    choices: [{ value: "preview" }, { value: "production" }],
  },
] as const

// Actions

function ButtonCover() {
  return (
    <div className="flex items-center gap-2">
      <Button>Deploy</Button>
      <Button variant="outline">Cancel</Button>
    </div>
  )
}

function ButtonGroupCover() {
  return (
    <ButtonGroup aria-label="Deploy actions">
      <Button variant="outline">Redeploy</Button>
      <Button variant="outline">Promote</Button>
      <ButtonGroupSeparator />
      <Button variant="outline" size="icon" aria-label="More deploy actions">
        <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} />
      </Button>
    </ButtonGroup>
  )
}

function ToggleCover() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Bold" defaultPressed>
        <HugeiconsIcon icon={TextBoldIcon} strokeWidth={2} />
        Bold
      </Toggle>
      <Toggle aria-label="Italic">
        <HugeiconsIcon icon={TextItalicIcon} strokeWidth={2} />
        Italic
      </Toggle>
    </div>
  )
}

function ToggleGroupCover() {
  return (
    <ToggleGroup
      variant="outline"
      aria-label="Text format"
      defaultValue={["bold"]}
    >
      <ToggleGroupItem value="bold" aria-label="Bold">
        <HugeiconsIcon icon={TextBoldIcon} strokeWidth={2} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <HugeiconsIcon icon={TextItalicIcon} strokeWidth={2} />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <HugeiconsIcon icon={TextUnderlineIcon} strokeWidth={2} />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

function BadgeCover() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Production</Badge>
      <Badge variant="secondary">Preview</Badge>
      <Badge variant="outline">v1.30.0</Badge>
    </div>
  )
}

function KbdCover() {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      Open search
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  )
}

function SpinnerCover() {
  return (
    <div className="flex items-center gap-3">
      <Spinner className="size-6" />
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Building
      </Button>
    </div>
  )
}

// Forms

function TextFieldCover() {
  return (
    <div className="w-60">
      <TextField
        label="Project name"
        defaultValue="acme-web"
        hint="Used in your deployment URLs."
      />
    </div>
  )
}

function TextAreaCover() {
  return (
    <div className="w-60">
      <TextArea
        label="Release notes"
        defaultValue="Faster builds and a new region in Frankfurt."
        minRows={2}
      />
    </div>
  )
}

function NumberInputCover() {
  return <NumberInput label="Instances" defaultValue={3} min={1} max={10} />
}

function TagInputCover() {
  return (
    <div className="w-64">
      <TagInput
        label="Domains"
        defaultValue={["acme.app", "www.acme.app"]}
        placeholder="Add a domain…"
      />
    </div>
  )
}

function LabelCover() {
  return (
    <Label>
      <Checkbox defaultChecked /> Deploy on every push
    </Label>
  )
}

function CheckboxCover() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox defaultChecked /> Run tests before deploy
      </Label>
      <Label>
        <Checkbox /> Notify on failure
      </Label>
    </div>
  )
}

function RadioGroupCover() {
  return (
    <RadioGroup aria-label="Build machine" defaultValue="standard">
      {["Standard", "Performance", "Enterprise"].map((plan) => (
        <Label key={plan}>
          <RadioGroupItem value={plan.toLowerCase()} />
          {plan}
        </Label>
      ))}
    </RadioGroup>
  )
}

function SwitchCover() {
  return (
    <Label>
      <Switch defaultChecked /> Preview deployments
    </Label>
  )
}

function SliderCover() {
  return (
    <div className="flex w-56 flex-col gap-3">
      <div className="flex justify-between text-sm">
        <span>Memory</span>
        <span className="text-muted-foreground tabular-nums">1024 MB</span>
      </div>
      <Slider aria-label="Memory" defaultValue={[40]} />
    </div>
  )
}

function SelectCover() {
  return (
    <Select defaultValue="production" itemToLabel={environmentLabel}>
      <SelectTrigger aria-label="Environment" className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {environments.map((environment) => (
          <SelectItem key={environment.value} value={environment.value}>
            {environment.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function NativeSelectCover() {
  return (
    <NativeSelect aria-label="Region" defaultValue="fra1">
      {regions.map((region) => (
        <NativeSelectOption key={region.value} value={region.value}>
          {region.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}

function ComboboxCover() {
  return (
    <Combobox defaultValue="fra1" itemToLabel={regionLabel}>
      <ComboboxInput aria-label="Region" placeholder="Select a region" />
      <ComboboxContent>
        <ComboboxEmpty>No regions found.</ComboboxEmpty>
        <ComboboxList>
          {regions.map((region) => (
            <ComboboxItem
              key={region.value}
              value={region.value}
              label={region.label}
            >
              {region.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function OtpInputCover() {
  return <OtpInput defaultValue="4829" label="Verification code" />
}

function InputGroupCover() {
  return (
    <InputGroup className="w-60">
      <InputGroupAddon>
        <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search projects…" />
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  )
}

function FieldCover() {
  const id = React.useId()

  return (
    <Field className="w-60">
      <FieldLabel htmlFor={id}>Build command</FieldLabel>
      <InputGroup>
        <InputGroupInput id={id} defaultValue="bun run build" />
      </InputGroup>
      <FieldDescription>Runs before every deploy.</FieldDescription>
    </Field>
  )
}

function CalendarCover() {
  return (
    <Scaled scale="0.5">
      <Calendar mode="single" defaultValue="2026-10-16" />
    </Scaled>
  )
}

function DatePickerCover() {
  return (
    <DatePicker
      label="Launch date"
      defaultValue={SAMPLE_DAY}
      today={TODAY}
      locale="en-US"
    />
  )
}

function TimePickerCover() {
  return <TimePicker label="Backup time" defaultValue="02:30" hourCycle={24} />
}

function ColorPickerCover() {
  return <ColorPicker label="Brand color" defaultValue="#0190fe" />
}

function RatingCover() {
  return <Rating aria-label="Deploy experience" defaultValue={4} />
}

// Display

function AlertCover() {
  return (
    <Alert className="w-64">
      <HugeiconsIcon icon={AlertCircleIcon} strokeWidth={2} />
      <AlertTitle>Build cache cleared</AlertTitle>
      <AlertDescription>The next deploy may take longer.</AlertDescription>
    </Alert>
  )
}

function CardCover() {
  return (
    <Card size="sm" className="w-60">
      <CardHeader>
        <CardTitle>acme-web</CardTitle>
        <CardDescription>Deployed 2 minutes ago</CardDescription>
        <CardAction>
          <Badge variant="secondary">Ready</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm">main · 3 regions</p>
      </CardContent>
    </Card>
  )
}

function AvatarCover() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg">
        <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <AvatarGroup>
        {people.slice(0, 3).map((person) => (
          <Avatar key={person.name}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+4</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}

function ItemCover() {
  return (
    <Item variant="outline" className="w-64">
      <ItemMedia variant="icon">
        <HugeiconsIcon icon={Folder01Icon} strokeWidth={2} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>acme-web</ItemTitle>
        <ItemDescription>Updated today</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Open
        </Button>
      </ItemActions>
    </Item>
  )
}

function EmptyCover() {
  return (
    <Empty className="p-0">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <HugeiconsIcon icon={InboxIcon} strokeWidth={2} />
        </EmptyMedia>
        <EmptyTitle>No deployments yet</EmptyTitle>
        <EmptyDescription>Push to main to start one.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Import project</Button>
      </EmptyContent>
    </Empty>
  )
}

function SkeletonCover() {
  return (
    <div className="flex w-60 items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}

function SeparatorCover() {
  return (
    <div className="flex w-56 flex-col gap-3 text-sm">
      <span>Settings</span>
      <Separator />
      <div className="flex h-5 items-center gap-3">
        <span>General</span>
        <Separator orientation="vertical" />
        <span>Domains</span>
        <Separator orientation="vertical" />
        <span>Billing</span>
      </div>
    </div>
  )
}

function AspectRatioCover() {
  return (
    <div className="w-48">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
        <img
          src={LANDSCAPE_IMAGE}
          alt="Preview of the site"
          className="size-full object-cover"
        />
      </AspectRatio>
    </div>
  )
}

function TableCover() {
  return (
    <Scaled scale="0.9">
      <div className="w-64">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.slice(0, 3).map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.status}</TableCell>
                <TableCell className="text-right tabular-nums">
                  ${invoice.amount.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Scaled>
  )
}

function ProgressCover() {
  return (
    <div className="w-56">
      <Progress value={64}>
        <ProgressLabel>Uploading assets</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}

function MarkerCover() {
  return (
    <Marker>
      <MarkerIcon>
        <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />
      </MarkerIcon>
      <MarkerContent>Today</MarkerContent>
    </Marker>
  )
}

function ScrollAreaCover() {
  return (
    <ScrollArea className="h-32 w-44 rounded-md border">
      <div className="p-3">
        {Array.from({ length: 12 }, (_, index) => `v1.${30 - index}.0`).map(
          (tag) => (
            <div key={tag}>
              <div className="text-sm">{tag}</div>
              <Separator className="my-2" />
            </div>
          )
        )}
      </div>
    </ScrollArea>
  )
}

function ResizableCover() {
  return (
    <ResizablePanelGroup className="h-28 w-60 rounded-lg border">
      <ResizablePanel defaultSize={40}>
        <div className="flex h-full items-center justify-center text-sm font-medium">
          Files
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize panels" />
      <ResizablePanel defaultSize={60}>
        <div className="flex h-full items-center justify-center text-sm font-medium">
          Editor
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

function CarouselCover() {
  return (
    <Carousel aria-label="Templates" className="w-44">
      <CarouselContent>
        {["Blog", "Store", "Docs", "Portfolio"].map((template) => (
          <CarouselItem key={template} className="basis-1/2">
            <div className="flex aspect-square items-center justify-center rounded-lg border bg-card text-sm font-medium">
              {template}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

function ChartCover() {
  return (
    <ChartContainer config={chartConfig} className="h-32 w-64">
      <BarChart data={visitors} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickFormatter={(value: string) => value.slice(0, 3)}
        />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

function CodeBlockCover() {
  return (
    <div className="w-64">
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>acme.config.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={CONFIG_CODE} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{CONFIG_CODE}</CodeBlockContent>
      </CodeBlock>
    </div>
  )
}

function AccordionCover() {
  return (
    <Accordion defaultValue={["domains"]} className="w-64">
      <AccordionItem value="domains">
        <AccordionTrigger>Custom domains</AccordionTrigger>
        <AccordionContent>Point a CNAME to acme.app.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="env">
        <AccordionTrigger>Environment variables</AccordionTrigger>
        <AccordionContent>Set per environment.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function CollapsibleCover() {
  return (
    <Collapsible defaultOpen className="flex w-60 flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">2 build logs</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
          Hide
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-3 py-2 text-sm">Install · 12s</div>
      <CollapsibleContent>
        <div className="rounded-md border px-3 py-2 text-sm">Build · 48s</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function TabsCover() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="deployments">Deployments</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm text-muted-foreground">
        3 regions, all healthy.
      </TabsContent>
      <TabsContent value="deployments">12 this week.</TabsContent>
      <TabsContent value="logs">No errors today.</TabsContent>
    </Tabs>
  )
}

// Overlays: triggers only. The popups stay closed.

function DialogCover() {
  return (
    <Dialog>
      <DialogTrigger render={outline}>Rename project</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>Your URLs change with the name.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

function AlertDialogCover() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        <HugeiconsIcon
          icon={Delete02Icon}
          strokeWidth={2}
          data-icon="inline-start"
        />
        Delete project
      </AlertDialogTrigger>
    </AlertDialog>
  )
}

function SheetCover() {
  return (
    <Sheet>
      <SheetTrigger render={outline}>
        <HugeiconsIcon
          icon={Settings01Icon}
          strokeWidth={2}
          data-icon="inline-start"
        />
        Project settings
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Project settings</SheetTitle>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}

function DrawerCover() {
  return (
    <Drawer>
      <DrawerTrigger render={outline}>View build log</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Build log</DrawerTitle>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  )
}

function PopoverCover() {
  return (
    <Popover>
      <PopoverTrigger render={outline}>
        <HugeiconsIcon
          icon={Globe02Icon}
          strokeWidth={2}
          data-icon="inline-start"
        />
        Regions
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Regions</PopoverTitle>
      </PopoverContent>
    </Popover>
  )
}

function HoverCardCover() {
  return (
    <HoverCard>
      <HoverCardTrigger
        render={<Button variant="link" />}
        className="flex items-center gap-2"
      >
        <Avatar size="sm">
          <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        @ada
      </HoverCardTrigger>
      <HoverCardContent>Ada Lovelace</HoverCardContent>
    </HoverCard>
  )
}

function TooltipCover() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="outline" size="icon" aria-label="Copy URL" />}
      >
        <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
      </TooltipTrigger>
      <TooltipContent>Copy URL</TooltipContent>
    </Tooltip>
  )
}

function DropdownMenuCover() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="icon" aria-label="Actions" />}
      >
        <HugeiconsIcon icon={MoreHorizontalIcon} strokeWidth={2} />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Redeploy</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ContextMenuCover() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-24 w-56 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
        Right-click a deployment
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Promote</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function MenubarCover() {
  return (
    <Menubar>
      {["Project", "Deploy", "View"].map((menu) => (
        <MenubarMenu key={menu}>
          <MenubarTrigger>{menu}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Open</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  )
}

function CommandCover() {
  return (
    <Scaled scale="0.9">
      <Command className="w-64 rounded-lg border">
        <CommandInput placeholder="Search commands…" />
        <CommandList>
          <CommandGroup heading="Project">
            <CommandItem value="deploy">
              <HugeiconsIcon icon={Rocket01Icon} strokeWidth={2} />
              Deploy
            </CommandItem>
            <CommandItem value="branches">
              <HugeiconsIcon icon={GitBranchIcon} strokeWidth={2} />
              Switch branch
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </Scaled>
  )
}

// Toasts portal to the page, so the cover shows what raises one.
function SonnerCover() {
  return (
    <Button variant="outline">
      <HugeiconsIcon
        icon={InformationCircleIcon}
        strokeWidth={2}
        data-icon="inline-start"
      />
      Show toast
    </Button>
  )
}

// Navigation

function BreadcrumbCover() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Acme</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">acme-web</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function PaginationCover() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function NavigationMenuCover() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#">Hosting</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="docs">
          <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const sidebarNav = [
  { title: "Overview", icon: DashboardSquare01Icon, active: true },
  { title: "Deployments", icon: Rocket01Icon, badge: "3" },
  { title: "Analytics", icon: Analytics01Icon },
]

function SidebarCover() {
  return (
    <div className="w-52 rounded-lg border bg-sidebar p-1 text-sidebar-foreground">
      <SidebarProvider className="min-h-0 flex-col">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel>acme-web</SidebarGroupLabel>
          <SidebarMenu>
            {sidebarNav.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton isActive={item.active}>
                  <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                  <span>{item.title}</span>
                </SidebarMenuButton>
                {item.badge ? (
                  <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarProvider>
    </div>
  )
}

// Chat

function MessageCover() {
  return (
    <Message className="w-64">
      <MessageAvatar>
        <Avatar size="sm">
          <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Ada · 10:24</MessageHeader>
        <Bubble variant="secondary">
          <BubbleContent>Can you check the build logs?</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

function BubbleCover() {
  return (
    <div className="flex w-64 flex-col gap-2">
      <Bubble align="end">
        <BubbleContent>Is production up?</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>Yes, all 3 regions are healthy.</BubbleContent>
      </Bubble>
    </div>
  )
}

function MessageScrollerCover() {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="relative h-36 w-64 rounded-lg border">
        <MessageScrollerViewport aria-label="Conversation" className="p-3">
          <MessageScrollerContent className="gap-2">
            {conversation.map((message) => (
              <MessageScrollerItem
                key={message.id}
                messageId={message.id}
                // The cover sits in an inert wrapper, and Chrome never paints
                // inert content-visibility:auto items. This keeps them drawn.
                className="[content-visibility:visible]"
              >
                <Message align={message.from === "user" ? "end" : "start"}>
                  <MessageContent>
                    <Bubble
                      variant={
                        message.from === "user" ? "default" : "secondary"
                      }
                      align={message.from === "user" ? "end" : "start"}
                    >
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

function AttachmentCover() {
  return (
    <div className="flex w-56 flex-col gap-2">
      <Attachment size="sm">
        <AttachmentMedia>
          <HugeiconsIcon icon={Pdf01Icon} strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>invoice.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove invoice.pdf">
            <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment size="sm" state="uploading">
        <AttachmentMedia>
          <HugeiconsIcon icon={Key01Icon} strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>.env</AttachmentTitle>
          <AttachmentDescription>Uploading</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  )
}

function TraceCover() {
  return (
    <Trace className="w-60">
      <TraceLine>
        <TraceIcon>
          <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Read the build log</TraceTitle>
        <TraceDescription>1.2s</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <HugeiconsIcon icon={SparklesIcon} strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Fix the missing type</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Start a new build</TraceTitle>
      </TraceLine>
    </Trace>
  )
}

function QuestionnaireCover() {
  return (
    <Scaled scale="0.8">
      <div className="w-72">
        <Questionnaire items={questionnaireItems}>
          <QuestionnaireItem name="target" required>
            <QuestionnaireTitle>
              Where should this deploy go?
            </QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="preview">Preview</QuestionnaireChoice>
              <QuestionnaireChoice value="production">
                Production
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
        </Questionnaire>
      </div>
    </Scaled>
  )
}

export const covers: Record<ComponentSlug, React.ComponentType> = {
  // Actions
  button: ButtonCover,
  "button-group": ButtonGroupCover,
  toggle: ToggleCover,
  "toggle-group": ToggleGroupCover,
  badge: BadgeCover,
  kbd: KbdCover,
  spinner: SpinnerCover,
  // Forms
  "text-field": TextFieldCover,
  "text-area": TextAreaCover,
  "number-input": NumberInputCover,
  "tag-input": TagInputCover,
  label: LabelCover,
  checkbox: CheckboxCover,
  "radio-group": RadioGroupCover,
  switch: SwitchCover,
  slider: SliderCover,
  select: SelectCover,
  "native-select": NativeSelectCover,
  combobox: ComboboxCover,
  "otp-input": OtpInputCover,
  "input-group": InputGroupCover,
  field: FieldCover,
  calendar: CalendarCover,
  "date-picker": DatePickerCover,
  "time-picker": TimePickerCover,
  "color-picker": ColorPickerCover,
  rating: RatingCover,
  // Display
  alert: AlertCover,
  card: CardCover,
  avatar: AvatarCover,
  item: ItemCover,
  empty: EmptyCover,
  skeleton: SkeletonCover,
  separator: SeparatorCover,
  "aspect-ratio": AspectRatioCover,
  table: TableCover,
  progress: ProgressCover,
  marker: MarkerCover,
  "scroll-area": ScrollAreaCover,
  resizable: ResizableCover,
  carousel: CarouselCover,
  chart: ChartCover,
  "code-block": CodeBlockCover,
  accordion: AccordionCover,
  collapsible: CollapsibleCover,
  tabs: TabsCover,
  // Overlays
  dialog: DialogCover,
  "alert-dialog": AlertDialogCover,
  sheet: SheetCover,
  drawer: DrawerCover,
  popover: PopoverCover,
  "hover-card": HoverCardCover,
  tooltip: TooltipCover,
  "dropdown-menu": DropdownMenuCover,
  "context-menu": ContextMenuCover,
  menubar: MenubarCover,
  command: CommandCover,
  sonner: SonnerCover,
  // Navigation
  breadcrumb: BreadcrumbCover,
  pagination: PaginationCover,
  "navigation-menu": NavigationMenuCover,
  sidebar: SidebarCover,
  // Chat
  message: MessageCover,
  bubble: BubbleCover,
  "message-scroller": MessageScrollerCover,
  attachment: AttachmentCover,
  trace: TraceCover,
  questionnaire: QuestionnaireCover,
}
