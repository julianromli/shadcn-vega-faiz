import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Calendar03Icon,
  CreditCardIcon,
  Delete02Icon,
  Logout01Icon,
  Settings01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { createToaster, Toaster } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"
import { AVATAR_IMAGE } from "@/components/canvas/examples/fixtures"

// Every overlay example opens from the same kind of trigger: an outline
// button. Only the prop under comparison changes.
const trigger = <Button variant="outline" />

function ProfileForm({ idPrefix }: { idPrefix: string }) {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-name`}>Name</FieldLabel>
        <Input id={`${idPrefix}-name`} defaultValue="Ada Lovelace" />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-email`}>Email</FieldLabel>
        <Input id={`${idPrefix}-email`} defaultValue="ada@example.com" />
      </Field>
    </FieldGroup>
  )
}

export function DialogExamples() {
  return (
    <Comparison title="Composition" columns={4}>
      <Slot label="form + DialogFooter">
        <Dialog>
          <DialogTrigger render={trigger}>Edit profile</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Changes stay in this preview.
              </DialogDescription>
            </DialogHeader>
            <ProfileForm idPrefix="dialog" />
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <DialogClose render={<Button />}>Save</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Slot>
      <Slot label="showCloseButton={false}">
        <Dialog>
          <DialogTrigger render={trigger}>Edit profile</DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Changes stay in this preview.
              </DialogDescription>
            </DialogHeader>
            <ProfileForm idPrefix="dialog-no-close" />
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      </Slot>
      <Slot label="DialogFooter showCloseButton">
        <Dialog>
          <DialogTrigger render={trigger}>Edit profile</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Changes stay in this preview.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton>
              <DialogClose render={<Button />}>Save</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Slot>
      <Slot label="long, scrolling content">
        <Dialog>
          <DialogTrigger render={trigger}>Edit profile</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Terms of use</DialogTitle>
              <DialogDescription>Read before you continue.</DialogDescription>
            </DialogHeader>
            <div className="-mx-4 max-h-64 overflow-y-auto px-4 text-sm">
              {Array.from({ length: 12 }, (_, index) => (
                <p key={index} className="mb-3">
                  Section {index + 1}. You keep the rights to your content. We
                  keep the service running and tell you before we change these
                  terms.
                </p>
              ))}
            </div>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      </Slot>
    </Comparison>
  )
}

function DeleteDialogBody() {
  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        <AlertDialogDescription>
          This removes the project and its files. Nothing is deleted in this
          preview.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogCancel variant="destructive">Delete</AlertDialogCancel>
      </AlertDialogFooter>
    </>
  )
}

export function AlertDialogExamples() {
  return (
    <>
      <Comparison title="Size · AlertDialogContent size" columns={3}>
        {variants.alertDialog.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <AlertDialog>
              <AlertDialogTrigger render={trigger}>
                Delete project
              </AlertDialogTrigger>
              <AlertDialogContent size={size}>
                <DeleteDialogBody />
              </AlertDialogContent>
            </AlertDialog>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={3}>
        <Slot label="AlertDialogMedia">
          <AlertDialog>
            <AlertDialogTrigger render={trigger}>
              Delete project
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogMedia>
                  <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />
                </AlertDialogMedia>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  This removes the project and its files. Nothing is deleted in
                  this preview.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogCancel variant="destructive">
                  Delete
                </AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Slot>
        <Slot label="AlertDialogAction">
          <AlertDialog>
            <AlertDialogTrigger render={trigger}>
              Delete project
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  AlertDialogAction is a plain button. It does not close the
                  dialog. Use Cancel to close.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Slot>
      </Comparison>
    </>
  )
}

export function SheetExamples() {
  return (
    <>
      <Comparison title="Side · SheetContent side" columns={4}>
        {variants.sheet.side.map((side) => (
          <Slot key={side} label={`side="${side}"`}>
            <Sheet>
              <SheetTrigger render={trigger}>Edit profile</SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>Edit profile</SheetTitle>
                  <SheetDescription>
                    Changes stay in this preview.
                  </SheetDescription>
                </SheetHeader>
                <div className="px-4">
                  <ProfileForm idPrefix={`sheet-${side}`} />
                </div>
                <SheetFooter>
                  <SheetClose render={<Button />}>Save</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Close button · showCloseButton" columns={4}>
        <Slot label="showCloseButton={false}">
          <Sheet>
            <SheetTrigger render={trigger}>Edit profile</SheetTrigger>
            <SheetContent showCloseButton={false}>
              <SheetHeader>
                <SheetTitle>Edit profile</SheetTitle>
                <SheetDescription>
                  Changes stay in this preview.
                </SheetDescription>
              </SheetHeader>
              <SheetFooter>
                <SheetClose render={<Button variant="outline" />}>
                  Close
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </Slot>
      </Comparison>
    </>
  )
}

function DrawerBody() {
  return (
    <>
      <DrawerHeader>
        <DrawerTitle>Move goal</DrawerTitle>
        <DrawerDescription>Set your daily activity goal.</DrawerDescription>
      </DrawerHeader>
      <div className="flex items-center justify-center p-4 text-5xl font-semibold tabular-nums">
        350
      </div>
      <DrawerFooter>
        <DrawerClose render={<Button />}>Save</DrawerClose>
        <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
      </DrawerFooter>
    </>
  )
}

export function DrawerExamples() {
  return (
    <>
      <Comparison title="Direction · swipeDirection" columns={4}>
        {variants.drawer.swipeDirection.map((swipeDirection) => (
          <Slot
            key={swipeDirection}
            label={`swipeDirection="${swipeDirection}"`}
          >
            <Drawer swipeDirection={swipeDirection}>
              <DrawerTrigger render={trigger}>Set goal</DrawerTrigger>
              <DrawerContent>
                <DrawerBody />
              </DrawerContent>
            </Drawer>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Options" columns={4}>
        <Slot label="showSwipeHandle">
          <Drawer showSwipeHandle>
            <DrawerTrigger render={trigger}>Set goal</DrawerTrigger>
            <DrawerContent>
              <DrawerBody />
            </DrawerContent>
          </Drawer>
        </Slot>
        <Slot label="snapPoints={[0.4, 1]}">
          <Drawer showSwipeHandle snapPoints={[0.4, 1]}>
            <DrawerTrigger render={trigger}>Set goal</DrawerTrigger>
            <DrawerContent>
              <DrawerBody />
            </DrawerContent>
          </Drawer>
        </Slot>
        <Slot label="modal={false}">
          <Drawer modal={false}>
            <DrawerTrigger render={trigger}>Set goal</DrawerTrigger>
            <DrawerContent>
              <DrawerBody />
            </DrawerContent>
          </Drawer>
        </Slot>
      </Comparison>
    </>
  )
}

function DimensionsPopover({
  side,
  align,
}: {
  side?: (typeof variants.popup.side)[number]
  align?: (typeof variants.popup.align)[number]
}) {
  return (
    <Popover>
      <PopoverTrigger render={trigger}>Dimensions</PopoverTrigger>
      <PopoverContent side={side} align={align}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the layer size.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup className="mt-3 gap-3">
          <Field orientation="horizontal">
            <FieldLabel htmlFor={`popover-${side}-${align}-w`} className="w-16">
              Width
            </FieldLabel>
            <Input
              id={`popover-${side}-${align}-w`}
              defaultValue="100%"
              className="h-8"
            />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}

export function PopoverExamples() {
  return (
    <>
      <Comparison title="Side · side" columns={4}>
        {variants.popup.side.map((side) => (
          <Slot key={side} label={`side="${side}"`}>
            <DimensionsPopover side={side} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Alignment · align" columns={4}>
        {variants.popup.align.map((align) => (
          <Slot key={align} label={`align="${align}"`}>
            <DimensionsPopover align={align} />
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

export function HoverCardExamples() {
  return (
    <Comparison title="Side · side" columns={4}>
      {variants.popup.side.map((side) => (
        <Slot key={side} label={`side="${side}"`}>
          <HoverCard>
            <HoverCardTrigger render={<Button variant="link" />}>
              @ada
            </HoverCardTrigger>
            <HoverCardContent side={side}>
              <div className="flex gap-3">
                <Avatar>
                  <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">Ada Lovelace</span>
                  <span className="text-muted-foreground">
                    Writes the first programs.
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <HugeiconsIcon
                      icon={Calendar03Icon}
                      strokeWidth={2}
                      className="size-3"
                    />
                    Joined December 1842
                  </span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </Slot>
      ))}
    </Comparison>
  )
}

export function TooltipExamples() {
  return (
    <>
      <Comparison title="Side · side" columns={4}>
        {variants.popup.side.map((side) => (
          <Slot key={side} label={`side="${side}"`}>
            <Tooltip>
              <TooltipTrigger render={trigger}>Save</TooltipTrigger>
              <TooltipContent side={side}>Save draft</TooltipContent>
            </Tooltip>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={4}>
        <Slot label="with Kbd">
          <Tooltip>
            <TooltipTrigger render={trigger}>Save</TooltipTrigger>
            <TooltipContent>
              Save draft <Kbd>⌘S</Kbd>
            </TooltipContent>
          </Tooltip>
        </Slot>
        <Slot label="disabled trigger wrapper">
          <Tooltip>
            <TooltipTrigger render={<span tabIndex={0} aria-label="Save" />}>
              <Button variant="outline" disabled>
                Save
              </Button>
            </TooltipTrigger>
            <TooltipContent>Nothing to save</TooltipContent>
          </Tooltip>
        </Slot>
      </Comparison>
    </>
  )
}

function AccountMenuItems() {
  const [showStatus, setShowStatus] = React.useState(true)
  const [position, setPosition] = React.useState("bottom")

  return (
    <>
      <DropdownMenuGroup>
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuItem>
          <HugeiconsIcon icon={UserIcon} strokeWidth={2} />
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <HugeiconsIcon icon={CreditCardIcon} strokeWidth={2} />
          Billing
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
          Settings
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem
        checked={showStatus}
        onCheckedChange={setShowStatus}
      >
        Status bar
      </DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
        <DropdownMenuLabel inset>Panel position</DropdownMenuLabel>
        <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
      <DropdownMenuSeparator />
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Email</DropdownMenuItem>
          <DropdownMenuItem>Message</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">
        <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
        Log out
      </DropdownMenuItem>
    </>
  )
}

export function DropdownMenuExamples() {
  return (
    <>
      <Comparison title="Composition" columns={4}>
        <Slot label="groups, shortcut, checkbox, radio, sub, destructive">
          <DropdownMenu>
            <DropdownMenuTrigger render={trigger}>
              Open menu
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <AccountMenuItems />
            </DropdownMenuContent>
          </DropdownMenu>
        </Slot>
      </Comparison>
      <Comparison title="Item style · DropdownMenuItem variant" columns={4}>
        {variants.menuItem.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            <DropdownMenu>
              <DropdownMenuTrigger render={trigger}>
                Open menu
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem variant={variant}>
                  <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Side · DropdownMenuContent side" columns={4}>
        {variants.popup.side.map((side) => (
          <Slot key={side} label={`side="${side}"`}>
            <DropdownMenu>
              <DropdownMenuTrigger render={trigger}>
                Open menu
              </DropdownMenuTrigger>
              <DropdownMenuContent side={side}>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

export function ContextMenuExamples() {
  const [bookmarks, setBookmarks] = React.useState(true)
  const [person, setPerson] = React.useState("ada")

  return (
    <Comparison title="Composition" columns={2}>
      <Slot label="right-click or long-press the area" layout="stretch">
        <ContextMenu>
          <ContextMenuTrigger className="flex h-40 items-center justify-center rounded-lg border border-dashed text-sm">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent className="w-56">
            <ContextMenuItem>
              Back
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              Forward
              <ContextMenuShortcut>⌘]</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Save page</ContextMenuItem>
                <ContextMenuItem>Developer tools</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuCheckboxItem
              checked={bookmarks}
              onCheckedChange={setBookmarks}
            >
              Show bookmarks
            </ContextMenuCheckboxItem>
            <ContextMenuSeparator />
            <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
              <ContextMenuLabel inset>People</ContextMenuLabel>
              <ContextMenuRadioItem value="ada">Ada</ContextMenuRadioItem>
              <ContextMenuRadioItem value="grace">Grace</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Slot>
    </Comparison>
  )
}

export function MenubarExamples() {
  const [wordWrap, setWordWrap] = React.useState(true)
  const [profile, setProfile] = React.useState("ada")

  return (
    <Comparison title="Composition" columns={1}>
      <Slot label="menus, shortcuts, sub, checkbox, radio">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New tab <MenubarShortcut>⌘T</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled>New incognito window</MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Share</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>Email link</MenubarItem>
                  <MenubarItem>Messages</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem variant="destructive">Close window</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem
                checked={wordWrap}
                onCheckedChange={setWordWrap}
              >
                Word wrap
              </MenubarCheckboxItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Profiles</MenubarTrigger>
            <MenubarContent>
              <MenubarRadioGroup value={profile} onValueChange={setProfile}>
                <MenubarRadioItem value="ada">Ada</MenubarRadioItem>
                <MenubarRadioItem value="grace">Grace</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Slot>
    </Comparison>
  )
}

function CommandItems() {
  return (
    <>
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Suggestions">
        <CommandItem value="calendar">
          <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />
          Calendar
        </CommandItem>
        <CommandItem value="search-emoji" disabled>
          Search emoji
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Settings">
        <CommandItem value="profile" shortcut="mod+p">
          <HugeiconsIcon icon={UserIcon} strokeWidth={2} />
          Profile
          <CommandShortcut />
        </CommandItem>
        <CommandItem value="billing" shortcut="mod+b">
          <HugeiconsIcon icon={CreditCardIcon} strokeWidth={2} />
          Billing
          <CommandShortcut />
        </CommandItem>
      </CommandGroup>
    </>
  )
}

function CommandDialogExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open command palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandItems />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

export function CommandExamples() {
  return (
    <Comparison title="Presentation" columns={2}>
      <Slot label="inline Command" layout="stretch">
        <Command className="rounded-lg border">
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandItems />
          </CommandList>
        </Command>
      </Slot>
      <Slot label="CommandDialog">
        <CommandDialogExample />
      </Slot>
    </Comparison>
  )
}

type ToasterApi = ReturnType<typeof createToaster>

// A toaster for this canvas only, so no toast reaches the module-level
// queue. Its toasts are dismissed when the canvas unmounts.
function useLocalToaster() {
  const [toaster] = React.useState(() => createToaster<unknown>())

  React.useEffect(() => () => toaster.dismiss(), [toaster])

  return toaster
}

function ToastTypeButtons({ toaster }: { toaster: ToasterApi }) {
  return (
    <>
      <Slot label="toast()">
        <Button variant="outline" onClick={() => toaster("Event created")}>
          Show toast
        </Button>
      </Slot>
      <Slot label="toast.success()">
        <Button
          variant="outline"
          onClick={() => toaster.success("Changes saved")}
        >
          Show toast
        </Button>
      </Slot>
      <Slot label="toast.info()">
        <Button
          variant="outline"
          onClick={() => toaster.info("A new version is available")}
        >
          Show toast
        </Button>
      </Slot>
      <Slot label="toast.warning()">
        <Button
          variant="outline"
          onClick={() => toaster.warning("Storage is almost full")}
        >
          Show toast
        </Button>
      </Slot>
      <Slot label="toast.error()">
        <Button
          variant="outline"
          onClick={() => toaster.error("Couldn't save changes")}
        >
          Show toast
        </Button>
      </Slot>
      <Slot label="toast.loading()">
        <Button
          variant="outline"
          onClick={() => {
            const id = toaster.loading("Uploading report.pdf…")
            window.setTimeout(() => {
              toaster.update(id, { title: "Report uploaded", type: "success" })
            }, 1500)
          }}
        >
          Show toast
        </Button>
      </Slot>
      <Slot label="description + action">
        <Button
          variant="outline"
          onClick={() =>
            toaster("Event created", {
              description: "Friday, October 16 at 10:00",
              action: {
                label: "Undo",
                onAction: () => toaster("Event removed"),
              },
            })
          }
        >
          Show toast
        </Button>
      </Slot>
    </>
  )
}

// No placement comparison: the project's ToastRegion pins itself to the
// bottom right with its own classes, so `side` and `align` do not move it
// on screen. Showing them side by side would look like a variant that does
// not exist.
export function ToastExamples() {
  const toaster = useLocalToaster()

  return (
    <>
      <Comparison title="Type" columns={4}>
        <ToastTypeButtons toaster={toaster} />
      </Comparison>
      <Toaster toaster={toaster} />
    </>
  )
}
