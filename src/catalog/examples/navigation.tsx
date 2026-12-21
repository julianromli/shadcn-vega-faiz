import type * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Analytics01Icon,
  Calendar03Icon,
  DashboardSquare01Icon,
  InboxIcon,
  MoreHorizontalIcon,
  PlusSignIcon,
  Settings01Icon,
  Task01Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Comparison, Slot } from "@/catalog/frame"
import { variants } from "@/catalog/variants"

// Links between catalog pages: the catalog shell turns a click on a local
// "/components/<name>" link into a router navigation, with no reload.

export function BreadcrumbExamples() {
  return (
    <Comparison title="Composition" columns={3}>
      <Slot label="links to catalog pages">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components/button">Button</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components/text-field">
                Text Field
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Slot>
      <Slot label="BreadcrumbEllipsis">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components/button">Button</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Slot>
      <Slot label="custom separator + external link">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="https://ui.shadcn.com">Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Slot>
    </Comparison>
  )
}

export function PaginationExamples() {
  return (
    <Comparison title="Composition" columns={2}>
      <Slot label="previous, pages, ellipsis, next">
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
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Slot>
      <Slot label="custom text">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" text="Newer" />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" text="Older" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Slot>
    </Comparison>
  )
}

const docs = [
  {
    title: "Button",
    href: "/components/button",
    description: "Actions in forms and dialogs.",
  },
  {
    title: "Dialog",
    href: "/components/dialog",
    description: "A window over the page.",
  },
  {
    title: "Tabs",
    href: "/components/tabs",
    description: "Panels you switch between.",
  },
  {
    title: "Table",
    href: "/components/table",
    description: "Rows and columns of data.",
  },
]

function SampleNavigationMenu({
  align,
}: {
  align?: (typeof variants.navigationMenu.align)[number]
}) {
  return (
    <NavigationMenu align={align}>
      <NavigationMenuList>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          {/* The viewport takes its size from the content, so the width goes
              on the content itself. */}
          <NavigationMenuContent className="w-max">
            <ul className="grid w-96 grid-cols-2 gap-1 p-1">
              {docs.map((doc) => (
                <li key={doc.title}>
                  <NavigationMenuLink
                    href={doc.href}
                    className="flex flex-col items-start gap-1"
                  >
                    <span className="font-medium">{doc.title}</span>
                    <span className="text-muted-foreground">
                      {doc.description}
                    </span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent className="w-max">
            <ul className="grid w-48 gap-1 p-1">
              <li>
                <NavigationMenuLink href="https://ui.shadcn.com/docs">
                  Docs (blocked)
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/components/code-block">
                  Code Block
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="sidebar">
          <NavigationMenuLink
            href="/components/sidebar"
            className={navigationMenuTriggerStyle()}
          >
            Sidebar
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export function NavigationMenuExamples() {
  return (
    <Comparison title="Viewport alignment · align" columns={3}>
      {variants.navigationMenu.align.map((align) => (
        <Slot key={align} label={`align="${align}"`}>
          <SampleNavigationMenu align={align} />
        </Slot>
      ))}
    </Comparison>
  )
}

const mainNav = [
  { title: "Dashboard", icon: DashboardSquare01Icon, active: true },
  { title: "Inbox", icon: InboxIcon, badge: "12" },
  { title: "Calendar", icon: Calendar03Icon },
  { title: "Reports", icon: Analytics01Icon },
]

function SampleSidebarBody() {
  return (
    <>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Acme Inc">
              <Avatar size="sm">
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <span>Acme Inc</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={item.active}
                    tooltip={item.title}
                  >
                    <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </>
  )
}

type SidebarProps = React.ComponentProps<typeof Sidebar>

// The sidebar positions itself with `position: fixed`. The frame sets
// `contain: layout`, which makes the frame the box the sidebar is fixed to,
// so each preview keeps its sidebar inside its own frame.
function SidebarFrame({
  side,
  variant,
  collapsible,
  defaultOpen,
}: Pick<SidebarProps, "side" | "variant" | "collapsible"> & {
  defaultOpen?: boolean
}) {
  const sidebar = (
    <Sidebar
      side={side}
      variant={variant}
      collapsible={collapsible}
      className="h-full"
    >
      <SampleSidebarBody />
    </Sidebar>
  )

  // A right-side sidebar comes after the inset, so its gap sits on the right.
  return (
    <div className="relative h-96 w-full overflow-hidden rounded-lg border [contain:layout]">
      <SidebarProvider defaultOpen={defaultOpen} className="h-full min-h-0">
        {side === "right" ? null : sidebar}
        <SidebarInset className="min-h-0">
          {/* The top bar shares the sidebar header's band, so their
              midlines line up. */}
          <header className="flex h-(--sb-band) items-center gap-2 border-b-[0.5px] px-(--sb-pad)">
            <SidebarTrigger />
            <span className="text-sm font-medium">Dashboard</span>
          </header>
          <div className="flex flex-1 flex-col gap-3 p-3">
            <div className="h-16 rounded-md bg-muted/60" />
            <div className="flex-1 rounded-md bg-muted/60" />
          </div>
        </SidebarInset>
        {side === "right" ? sidebar : null}
      </SidebarProvider>
    </div>
  )
}

export function SidebarExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={3}>
        {variants.sidebar.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <SidebarFrame variant={variant} />
          </Slot>
        ))}
      </Comparison>
      <Comparison
        title="Collapse mode · collapsible (collapsed with defaultOpen={false})"
        columns={3}
      >
        {variants.sidebar.collapsible.map((collapsible) => (
          <Slot
            key={collapsible}
            label={`collapsible="${collapsible}"`}
            layout="stretch"
          >
            <SidebarFrame collapsible={collapsible} defaultOpen={false} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Side · side" columns={3}>
        {variants.sidebar.side.map((side) => (
          <Slot key={side} label={`side="${side}"`} layout="stretch">
            <SidebarFrame side={side} />
          </Slot>
        ))}
      </Comparison>
      <Comparison
        title="Menu button style and size · SidebarMenuButton variant / size"
        columns={3}
      >
        <Slot label="variant · size" layout="stretch">
          <div className="flex w-full flex-col gap-4 rounded-lg border bg-sidebar p-2 text-sidebar-foreground">
            <SidebarProvider className="min-h-0 flex-col">
              <SidebarMenu>
                {variants.sidebar.menuButtonVariant.map((variant) => (
                  <SidebarMenuItem key={variant}>
                    <SidebarMenuButton variant={variant}>
                      <HugeiconsIcon icon={Task01Icon} strokeWidth={2} />
                      <span>variant="{variant}"</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
              <SidebarSeparator className="mx-0" />
              <SidebarMenu>
                {variants.sidebar.menuButtonSize.map((size) => (
                  <SidebarMenuItem key={size}>
                    <SidebarMenuButton size={size}>
                      <HugeiconsIcon icon={Task01Icon} strokeWidth={2} />
                      <span>size="{size}"</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarProvider>
          </div>
        </Slot>
        <Slot label="input, actions, sub menu, skeleton" layout="stretch">
          <div className="flex w-full flex-col gap-2 rounded-lg border bg-sidebar p-2 text-sidebar-foreground">
            <SidebarProvider className="min-h-0 flex-col">
              <SidebarInput aria-label="Search" placeholder="Search…" />
              <SidebarGroup className="px-0">
                <SidebarGroupLabel>Projects</SidebarGroupLabel>
                <SidebarGroupAction title="Add project">
                  <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
                  <span className="sr-only">Add project</span>
                </SidebarGroupAction>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <HugeiconsIcon icon={Task01Icon} strokeWidth={2} />
                      <span>Design system</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction showOnHover>
                      <HugeiconsIcon
                        icon={MoreHorizontalIcon}
                        strokeWidth={2}
                      />
                      <span className="sr-only">More</span>
                    </SidebarMenuAction>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          href="/components/button"
                          isActive
                        >
                          <span>Button</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="/components/card">
                          <span>Card</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSkeleton showIcon />
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarProvider>
          </div>
        </Slot>
      </Comparison>
    </>
  )
}
