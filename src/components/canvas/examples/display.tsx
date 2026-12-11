import { HugeiconsIcon } from "@hugeicons/react"
import {
  AlertCircleIcon,
  ArrowRight01Icon,
  Calendar03Icon,
  Folder01Icon,
  InboxIcon,
} from "@hugeicons/core-free-icons"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Checkbox } from "@/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"
import {
  AVATAR_IMAGE,
  LANDSCAPE_IMAGE,
  invoices,
  people,
  tags,
} from "@/components/canvas/examples/fixtures"

export function AlertExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={2}>
        {variants.alert.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <Alert variant={variant}>
              <HugeiconsIcon icon={AlertCircleIcon} strokeWidth={2} />
              <AlertTitle>Your session expires soon</AlertTitle>
              <AlertDescription>
                Save your work to keep your changes.
              </AlertDescription>
            </Alert>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={2}>
        <Slot label="no icon" layout="stretch">
          <Alert>
            <AlertTitle>Your session expires soon</AlertTitle>
            <AlertDescription>
              Save your work to keep your changes.
            </AlertDescription>
          </Alert>
        </Slot>
        <Slot label="AlertAction" layout="stretch">
          <Alert>
            <HugeiconsIcon icon={AlertCircleIcon} strokeWidth={2} />
            <AlertTitle>Your session expires soon</AlertTitle>
            <AlertDescription>
              Save your work to keep your changes.
            </AlertDescription>
            <AlertAction>
              <Button size="xs" variant="outline">
                Save
              </Button>
            </AlertAction>
          </Alert>
        </Slot>
      </Comparison>
    </>
  )
}

function SampleCard({ size }: { size?: "default" | "sm" }) {
  return (
    <Card size={size} className="w-full">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Billed every month.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Current</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>5 of 10 seats in use. Next invoice on October 16.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Upgrade</Button>
        <Button size="sm" variant="outline">
          Manage
        </Button>
      </CardFooter>
    </Card>
  )
}

export function CardExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={3}>
        {variants.card.size.map((size) => (
          <Slot key={size} label={`size="${size}"`} layout="stretch">
            <SampleCard size={size} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={3}>
        <Slot label="image first" layout="stretch">
          <Card className="w-full">
            <img
              src={LANDSCAPE_IMAGE}
              alt="Mountains at noon"
              className="aspect-video w-full object-cover"
            />
            <CardHeader>
              <CardTitle>Weekend trip</CardTitle>
              <CardDescription>Two nights in the mountains.</CardDescription>
            </CardHeader>
          </Card>
        </Slot>
        <Slot label="header with border-b" layout="stretch">
          <Card className="w-full">
            <CardHeader className="border-b">
              <CardTitle>Team plan</CardTitle>
              <CardDescription>Billed every month.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>5 of 10 seats in use.</p>
            </CardContent>
            <CardFooter className="border-t">
              <Button size="sm" variant="outline" className="w-full">
                Manage seats
              </Button>
            </CardFooter>
          </Card>
        </Slot>
      </Comparison>
    </>
  )
}

export function AvatarExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={4}>
        {variants.avatar.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Avatar size={size}>
              <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Content" columns={4}>
        <Slot label="AvatarImage">
          <Avatar>
            <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </Slot>
        <Slot label="AvatarFallback">
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </Slot>
        <Slot label="AvatarBadge">
          <Avatar>
            <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
            <AvatarFallback>AL</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </Slot>
        <Slot label="AvatarGroup + AvatarGroupCount">
          <AvatarGroup>
            {people.slice(0, 3).map((person) => (
              <Avatar key={person.name}>
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+5</AvatarGroupCount>
          </AvatarGroup>
        </Slot>
      </Comparison>
    </>
  )
}

function SampleItem({
  variant,
  size,
}: {
  variant?: "default" | "outline" | "muted"
  size?: "default" | "sm" | "xs"
}) {
  return (
    <Item variant={variant} size={size} className="w-full">
      <ItemMedia variant="icon">
        <HugeiconsIcon icon={Folder01Icon} strokeWidth={2} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Design files</ItemTitle>
        <ItemDescription>12 files, changed today</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Open
        </Button>
      </ItemActions>
    </Item>
  )
}

export function ItemExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={3}>
        {variants.item.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <SampleItem variant={variant} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title='Size · size (variant="outline")' columns={3}>
        {variants.item.size.map((size) => (
          <Slot key={size} label={`size="${size}"`} layout="stretch">
            <SampleItem variant="outline" size={size} />
          </Slot>
        ))}
      </Comparison>
      <Comparison
        title='Media · ItemMedia variant (variant="outline")'
        columns={3}
      >
        {variants.item.mediaVariant.map((mediaVariant) => (
          <Slot
            key={mediaVariant}
            label={`variant="${mediaVariant}"`}
            layout="stretch"
          >
            <Item variant="outline" className="w-full">
              <ItemMedia variant={mediaVariant}>
                {mediaVariant === "image" ? (
                  <img src={AVATAR_IMAGE} alt="Ada Lovelace" />
                ) : (
                  <HugeiconsIcon icon={Folder01Icon} strokeWidth={2} />
                )}
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Design files</ItemTitle>
                <ItemDescription>12 files, changed today</ItemDescription>
              </ItemContent>
            </Item>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={3}>
        <Slot label="render={<a />}" layout="stretch">
          <Item variant="outline" render={<a href="#group-card" />}>
            <ItemContent>
              <ItemTitle>Go to Card</ItemTitle>
              <ItemDescription>
                Moves the camera to the Card group.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                strokeWidth={2}
                className="size-4"
              />
            </ItemActions>
          </Item>
        </Slot>
        <Slot label="ItemGroup + ItemSeparator" layout="stretch">
          <ItemGroup>
            {people.slice(0, 2).map((person, index) => (
              <div key={person.name}>
                {index > 0 ? <ItemSeparator /> : null}
                <Item size="sm">
                  <ItemMedia>
                    <Avatar size="sm">
                      <AvatarFallback>{person.initials}</AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{person.name}</ItemTitle>
                    <ItemDescription>{person.email}</ItemDescription>
                  </ItemContent>
                </Item>
              </div>
            ))}
          </ItemGroup>
        </Slot>
        <Slot label="ItemHeader + ItemFooter" layout="stretch">
          <Item variant="outline">
            <ItemHeader>
              <span className="text-xs text-muted-foreground">Invoice</span>
              <Badge variant="secondary">Paid</Badge>
            </ItemHeader>
            <ItemContent>
              <ItemTitle>INV-001</ItemTitle>
              <ItemDescription>Credit card</ItemDescription>
            </ItemContent>
            <ItemFooter>
              <span className="text-sm tabular-nums">$250.00</span>
            </ItemFooter>
          </Item>
        </Slot>
      </Comparison>
    </>
  )
}

export function EmptyExamples() {
  return (
    <>
      <Comparison title="Media · EmptyMedia variant" columns={2}>
        {variants.emptyMedia.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <Empty className="rounded-lg bg-background">
              <EmptyHeader>
                <EmptyMedia variant={variant}>
                  <HugeiconsIcon icon={InboxIcon} strokeWidth={2} />
                </EmptyMedia>
                <EmptyTitle>No messages</EmptyTitle>
                <EmptyDescription>New messages show up here.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm">Compose</Button>
              </EmptyContent>
            </Empty>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={2}>
        <Slot label="avatar media, no actions" layout="stretch">
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <Avatar size="lg">
                  <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              </EmptyMedia>
              <EmptyTitle>Ada is away</EmptyTitle>
              <EmptyDescription>She is back on Monday.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Slot>
      </Comparison>
    </>
  )
}

export function SkeletonExamples() {
  return (
    <Comparison title="Composition" columns={3}>
      <Slot label="profile row" layout="stretch">
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </Slot>
      <Slot label="card" layout="stretch">
        <div className="flex flex-col gap-3">
          <Skeleton className="aspect-video w-full rounded-xl" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </Slot>
      <Slot label="text block" layout="stretch">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </Slot>
    </Comparison>
  )
}

export function SeparatorExamples() {
  return (
    <Comparison title="Orientation · orientation" columns={2}>
      <Slot label='orientation="horizontal"' layout="stretch">
        <div className="flex flex-col gap-3 text-sm">
          <span>Account</span>
          <Separator orientation="horizontal" />
          <span>Billing</span>
        </div>
      </Slot>
      <Slot label='orientation="vertical"'>
        <div className="flex h-5 items-center gap-3 text-sm">
          <span>Account</span>
          <Separator orientation="vertical" />
          <span>Billing</span>
        </div>
      </Slot>
    </Comparison>
  )
}

export function AspectRatioExamples() {
  return (
    <Comparison title="Ratio · ratio" columns={3}>
      {[16 / 9, 4 / 3, 1].map((ratio, index) => (
        <Slot
          key={ratio}
          label={`ratio={${["16 / 9", "4 / 3", "1"][index]}}`}
          layout="stretch"
        >
          <AspectRatio
            ratio={ratio}
            className="overflow-hidden rounded-lg bg-muted"
          >
            <img
              src={LANDSCAPE_IMAGE}
              alt="Mountains at noon"
              className="size-full object-cover"
            />
          </AspectRatio>
        </Slot>
      ))}
    </Comparison>
  )
}

export function TableExamples() {
  const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0)

  return (
    <Comparison title="Composition" columns={1}>
      <Slot
        label="TableCaption + TableFooter + Checkbox cells"
        layout="stretch"
      >
        <Table>
          <TableCaption>Recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Checkbox aria-label="Select all invoices" />
              </TableHead>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice, index) => (
              <TableRow
                key={invoice.id}
                data-state={index === 1 ? "selected" : undefined}
              >
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${invoice.id}`}
                    defaultChecked={index === 1}
                  />
                </TableCell>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.status}</TableCell>
                <TableCell>{invoice.method}</TableCell>
                <TableCell className="text-right tabular-nums">
                  ${invoice.amount.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4}>Total</TableCell>
              <TableCell className="text-right tabular-nums">
                ${total.toFixed(2)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Slot>
    </Comparison>
  )
}

export function ProgressExamples() {
  return (
    <>
      <Comparison title="Value · value" columns={4}>
        {[0, 33, 66, 100].map((value) => (
          <Slot key={value} label={`value={${value}}`} layout="stretch">
            <Progress value={value} aria-label="Upload" />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={4}>
        <Slot label="value={null} (indeterminate)" layout="stretch">
          <Progress value={null} aria-label="Upload" />
        </Slot>
        <Slot label="ProgressLabel + ProgressValue" layout="stretch">
          <Progress value={66}>
            <ProgressLabel>Upload</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Slot>
      </Comparison>
    </>
  )
}

export function MarkerExamples() {
  return (
    <Comparison title="Style · variant" columns={3}>
      {variants.marker.variant.map((variant) => (
        <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
          <Marker variant={variant}>
            <MarkerIcon>
              <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />
            </MarkerIcon>
            <MarkerContent>Today</MarkerContent>
          </Marker>
        </Slot>
      ))}
    </Comparison>
  )
}

export function ScrollAreaExamples() {
  return (
    <Comparison title="Orientation · ScrollBar orientation" columns={2}>
      <Slot label='orientation="vertical"'>
        <ScrollArea className="h-56 w-48 rounded-md border">
          <div className="p-4">
            <p className="mb-3 text-sm font-medium">Tags</p>
            {tags.map((tag) => (
              <div key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </div>
            ))}
          </div>
        </ScrollArea>
      </Slot>
      <Slot label='orientation="horizontal"'>
        <ScrollArea className="w-72 rounded-md border whitespace-nowrap">
          <div className="flex w-max gap-3 p-4">
            {tags.slice(0, 10).map((tag) => (
              <div
                key={tag}
                className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm"
              >
                {tag}
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Slot>
    </Comparison>
  )
}

function Pane({ label }: { label: string }) {
  return (
    <div className="flex h-full items-center justify-center p-4 text-sm font-medium">
      {label}
    </div>
  )
}

export function ResizableExamples() {
  return (
    <>
      <Comparison title="Orientation · orientation" columns={2}>
        {(["horizontal", "vertical"] as const).map((orientation) => (
          <Slot
            key={orientation}
            label={`orientation="${orientation}"`}
            layout="stretch"
          >
            <ResizablePanelGroup
              orientation={orientation}
              className="h-48 rounded-lg border"
            >
              <ResizablePanel defaultSize={50}>
                <Pane label="One" />
              </ResizablePanel>
              <ResizableHandle aria-label="Resize panels" />
              <ResizablePanel defaultSize={50}>
                <Pane label="Two" />
              </ResizablePanel>
            </ResizablePanelGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Handle · withHandle" columns={2}>
        {[false, true].map((withHandle) => (
          <Slot
            key={String(withHandle)}
            label={`withHandle={${withHandle}}`}
            layout="stretch"
          >
            <ResizablePanelGroup className="h-48 rounded-lg border">
              <ResizablePanel defaultSize={50}>
                <Pane label="One" />
              </ResizablePanel>
              <ResizableHandle
                withHandle={withHandle}
                aria-label="Resize panels"
              />
              <ResizablePanel defaultSize={50}>
                <Pane label="Two" />
              </ResizablePanel>
            </ResizablePanelGroup>
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

const slides = [1, 2, 3, 4, 5]

function SlideCard({ number }: { number: number }) {
  return (
    <div className="flex aspect-square items-center justify-center rounded-xl border bg-card text-3xl font-semibold">
      {number}
    </div>
  )
}

export function CarouselExamples() {
  return (
    <>
      <Comparison title="Orientation · orientation" columns={3}>
        {variants.carousel.orientation.map((orientation) => (
          <Slot
            key={orientation}
            label={`orientation="${orientation}"`}
            className="py-12"
          >
            <Carousel
              orientation={orientation}
              aria-label="Featured"
              className="w-40"
            >
              <CarouselContent
                className={orientation === "vertical" ? "h-44" : undefined}
              >
                {slides.map((slide) => (
                  <CarouselItem key={slide}>
                    <SlideCard number={slide} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Alignment · align (two slides per view)" columns={3}>
        {variants.carousel.align.map((align) => (
          <Slot key={align} label={`align="${align}"`} className="px-12">
            <Carousel align={align} aria-label="Featured" className="w-56">
              <CarouselContent>
                {slides.map((slide) => (
                  <CarouselItem key={slide} className="basis-2/3">
                    <SlideCard number={slide} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

const faqs = [
  {
    value: "shipping",
    question: "What are your shipping options?",
    answer: "Standard (5 to 7 days), express (2 to 3 days) and overnight.",
  },
  {
    value: "returns",
    question: "What is your return policy?",
    answer: "Return any unused item within 30 days.",
  },
  {
    value: "support",
    question: "How can I reach support?",
    answer: "Email or chat. We answer within one business day.",
  },
]

function FaqItems({ disabledValue }: { disabledValue?: string }) {
  return (
    <>
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.value}
          value={faq.value}
          disabled={faq.value === disabledValue}
        >
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </>
  )
}

export function AccordionExamples() {
  return (
    <Comparison title="Behavior" columns={3}>
      <Slot label="single (default)" layout="stretch">
        <Accordion defaultValue={["shipping"]}>
          <FaqItems />
        </Accordion>
      </Slot>
      <Slot label="multiple" layout="stretch">
        <Accordion multiple defaultValue={["shipping", "returns"]}>
          <FaqItems />
        </Accordion>
      </Slot>
      <Slot label="one item disabled" layout="stretch">
        <Accordion defaultValue={["shipping"]}>
          <FaqItems disabledValue="support" />
        </Accordion>
      </Slot>
    </Comparison>
  )
}

function SampleCollapsible({ defaultOpen }: { defaultOpen?: boolean }) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="flex w-64 flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">3 starred repositories</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
          Toggle
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-3 py-2 text-sm">ui-sdk/react</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border px-3 py-2 text-sm">ui-sdk/core</div>
        <div className="rounded-md border px-3 py-2 text-sm">shadcn/ui</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function CollapsibleExamples() {
  return (
    <Comparison title="State · defaultOpen" columns={2}>
      <Slot label="closed">
        <SampleCollapsible />
      </Slot>
      <Slot label="defaultOpen">
        <SampleCollapsible defaultOpen />
      </Slot>
    </Comparison>
  )
}

function SampleTabs({
  listVariant,
  orientation,
}: {
  listVariant?: "default" | "line"
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <Tabs defaultValue="account" orientation={orientation}>
      <TabsList variant={listVariant} aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your profile.</TabsContent>
      <TabsContent value="password">Choose a new password.</TabsContent>
      <TabsContent value="billing">Update your card.</TabsContent>
    </Tabs>
  )
}

export function TabsExamples() {
  return (
    <>
      <Comparison title="List style · TabsList variant" columns={2}>
        {variants.tabs.listVariant.map((listVariant) => (
          <Slot key={listVariant} label={`variant="${listVariant}"`}>
            <SampleTabs listVariant={listVariant} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Orientation · orientation" columns={2}>
        {variants.tabs.orientation.map((orientation) => (
          <Slot key={orientation} label={`orientation="${orientation}"`}>
            <SampleTabs orientation={orientation} />
          </Slot>
        ))}
      </Comparison>
    </>
  )
}
