import * as React from "react"
import { Link, Outlet, useRouter, useRouterState } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ComputerIcon,
  GithubIcon,
  Moon02Icon,
  SearchIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons"

import { useTheme } from "@/components/theme-provider"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { foundations } from "@/catalog/foundations"
import { categories, components } from "@/catalog/registry"

// The catalog's frame, after Geist: one centred column with hairline edges.
// A header band on top (the name in a cell as wide as the sidebar, search,
// source, theme), then the sidebar and the page side by side.

const SITE_NAME = "Vega Design System"
const REPO_URL = "https://github.com/julianromli/shadcn-vega-faiz"

type NavItem = {
  title: string
  path: string
  link: React.ReactElement
}
type NavGroup = { label: string; items: NavItem[] }

const navGroups: NavGroup[] = [
  {
    label: "Foundations",
    items: foundations.map((page) => ({
      title: page.title,
      path: `/foundations/${page.slug}`,
      link: <Link to="/foundations/$slug" params={{ slug: page.slug }} />,
    })),
  },
  ...categories.map((category) => ({
    label: category,
    items: components
      .filter((entry) => entry.category === category)
      .map((entry) => ({
        title: entry.title,
        path: `/components/${entry.slug}`,
        link: <Link to="/components/$slug" params={{ slug: entry.slug }} />,
      })),
  })),
]

export function CatalogShell() {
  const [searchOpen, setSearchOpen] = React.useState(false)

  // ⌘K / Ctrl+K opens search from anywhere, as on Geist.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    // Rows of 36px: the docs nav reads at a calmer density than an app's.
    <SidebarProvider
      style={{ "--sb-row": "2.25rem" } as React.CSSProperties}
      className="justify-center"
    >
      <div className="flex min-h-svh w-full max-w-[90rem] flex-col min-[90rem]:border-x-[0.5px]">
        <CatalogHeader onSearch={() => setSearchOpen(true)} />
        <div className="flex flex-1">
          <CatalogSidebar />
          <main className="min-w-0 flex-1">
            <LocalLinks>
              <Outlet />
            </LocalLinks>
          </main>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      {/* One toaster for every page: the Sonner examples call toast(). */}
      <Toaster />
    </SidebarProvider>
  )
}

function CatalogHeader({ onSearch }: { onSearch: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 border-b-[0.5px] bg-background">
      <div className="hidden w-(--sidebar-width) shrink-0 items-center border-r-[0.5px] px-6 md:flex">
        <SiteName />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-2 px-4 md:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="min-w-0 flex-1 md:hidden">
          <SiteName />
        </div>
        <SearchTrigger onSearch={onSearch} />
        <div className="ml-auto flex items-center gap-2">
          <SourceLink />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  )
}

function SiteName() {
  return (
    <Link
      to="/"
      className="flex min-w-0 items-center gap-2.5 rounded-sm text-base outline-offset-2 focus-visible:outline-2"
    >
      <SiteMark />
      <span className="truncate">
        {SITE_NAME.split(" ")[0]}
        {/* The short name on a phone, so the header fits. */}
        <span className="max-sm:hidden">
          {" "}
          {SITE_NAME.split(" ").slice(1).join(" ")}
        </span>
      </span>
    </Link>
  )
}

// The shadcn mark, drawn in the theme's primary so it reads in both themes.
function SiteMark() {
  return (
    <span
      aria-hidden
      className="grid size-6 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground shadow-primary"
    >
      <svg viewBox="0 0 256 256" className="size-3.5" fill="none">
        <path
          d="M208 128 128 208M192 40 40 192"
          stroke="currentColor"
          strokeWidth="28"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

// Looks like a field, opens the command palette: a field that only opens
// a dialog should not take text itself.
function SearchTrigger({ onSearch }: { onSearch: () => void }) {
  return (
    <>
      <button
        type="button"
        onClick={onSearch}
        className="hidden h-8 w-64 items-center justify-between gap-3 rounded-md field-surface pr-1.5 pl-3 text-sm text-muted-foreground outline-offset-2 focus-visible:outline-2 md:flex"
      >
        Search components
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Search components"
        className="md:hidden"
        onClick={onSearch}
      >
        <HugeiconsIcon icon={SearchIcon} strokeWidth={2} />
      </Button>
    </>
  )
}

function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search components"
      description="Go to a component or foundation page."
    >
      <Command
        onAction={(path) => {
          onOpenChange(false)
          router.history.push(path)
        }}
      >
        <CommandInput placeholder="Search components…" />
        <CommandList className="max-h-96">
          <CommandEmpty>No pages match.</CommandEmpty>
          {navGroups.map((group) => (
            <CommandGroup key={group.label} heading={group.label}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.path}
                  value={item.path}
                  label={item.title}
                >
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

// A link styled as a button, since it goes to another site.
function SourceLink() {
  return (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Source on GitHub (opens in a new tab)"
      title="Source on GitHub"
      className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
    >
      <HugeiconsIcon icon={GithubIcon} strokeWidth={2} />
    </a>
  )
}

const themes = [
  { value: "system", label: "System theme", icon: ComputerIcon },
  { value: "light", label: "Light theme", icon: Sun03Icon },
  { value: "dark", label: "Dark theme", icon: Moon02Icon },
] as const

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()

  return (
    <ToggleGroup
      spacing={0}
      size="sm"
      aria-label="Theme"
      value={[theme]}
      onValueChange={(value) => {
        // A segmented control always keeps one option on.
        const next = value[0]
        if (next === "system" || next === "light" || next === "dark") {
          setTheme(next)
        }
      }}
    >
      {themes.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          aria-label={option.label}
          title={option.label}
        >
          <HugeiconsIcon icon={option.icon} strokeWidth={2} />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

function CatalogSidebar() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const { isMobile, setOpenMobile } = useSidebar()
  const asideRef = React.useRef<HTMLElement>(null)

  // A page opened from search or a link may sit far down the list: bring
  // its row into view, without moving a row that is already visible.
  React.useEffect(() => {
    const aside = asideRef.current
    const row = aside?.querySelector("[data-active]")
    const list = aside?.querySelector("[data-sidebar=content]")
    if (!row || !list) return
    const rowBox = row.getBoundingClientRect()
    const listBox = list.getBoundingClientRect()
    if (rowBox.top < listBox.top || rowBox.bottom > listBox.bottom) {
      // Centred, so the rows around it show where it sits.
      list.scrollTop +=
        rowBox.top - listBox.top - (listBox.height - rowBox.height) / 2
    }
  }, [pathname])

  const nav = (
    <SidebarContent className="py-3">
      {navGroups.map((group) => (
        <SidebarGroup key={group.label}>
          <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    isActive={pathname === item.path}
                    render={item.link}
                    onClick={() => setOpenMobile(false)}
                  >
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </SidebarContent>
  )

  // Below 768px the same nav opens as a sheet from the header's button.
  if (isMobile) return <Sidebar>{nav}</Sidebar>

  return (
    <aside
      ref={asideRef}
      className="sticky top-16 h-[calc(100svh-4rem)] shrink-0 border-r-[0.5px]"
    >
      <Sidebar collapsible="none" className="bg-transparent">
        {nav}
      </Sidebar>
    </aside>
  )
}

// The examples use plain <a href="/components/…"> links, as product code
// would. A click on one becomes a router navigation instead of a reload.
// A bare "#" link (pagination samples) goes nowhere.
function LocalLinks({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  return (
    <div
      className="flex flex-1 flex-col"
      onClickCapture={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return
        }
        const anchor = (event.target as Element).closest("a")
        const href = anchor?.getAttribute("href")
        if (!anchor || !href || anchor.target === "_blank") return

        if (href === "#") {
          event.preventDefault()
          return
        }
        if (href.startsWith("/") && !href.startsWith("//")) {
          event.preventDefault()
          router.history.push(href)
        }
      }}
    >
      {children}
    </div>
  )
}
