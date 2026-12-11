import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  CommandIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"

const LABEL = "Continue"

export function ButtonExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={6}>
        {variants.button.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            <Button variant={variant}>{LABEL}</Button>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Size · size" columns={6}>
        {variants.button.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Button size={size}>{LABEL}</Button>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Icon-only size · size" columns={6}>
        {variants.button.iconSize.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Button size={size} aria-label={LABEL}>
              <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
            </Button>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Icon position · data-icon" columns={6}>
        <Slot label="no icon">
          <Button>{LABEL}</Button>
        </Slot>
        <Slot label='data-icon="inline-start"'>
          <Button>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              data-icon="inline-start"
            />
            {LABEL}
          </Button>
        </Slot>
        <Slot label='data-icon="inline-end"'>
          <Button>
            {LABEL}
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              data-icon="inline-end"
            />
          </Button>
        </Slot>
      </Comparison>
      <Comparison title="State" columns={6}>
        <Slot label="enabled">
          <Button>{LABEL}</Button>
        </Slot>
        <Slot label="disabled">
          <Button disabled>{LABEL}</Button>
        </Slot>
        <Slot label="aria-invalid">
          <Button aria-invalid>{LABEL}</Button>
        </Slot>
      </Comparison>
    </>
  )
}

function GroupButtons() {
  return (
    <>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </>
  )
}

export function ButtonGroupExamples() {
  return (
    <>
      <Comparison title="Orientation · orientation" columns={3}>
        {variants.buttonGroup.orientation.map((orientation) => (
          <Slot key={orientation} label={`orientation="${orientation}"`}>
            <ButtonGroup orientation={orientation} aria-label="Message actions">
              <GroupButtons />
            </ButtonGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={3}>
        <Slot label="ButtonGroupSeparator">
          <ButtonGroup aria-label="Copy actions">
            <Button variant="secondary">Copy</Button>
            <ButtonGroupSeparator />
            <Button
              variant="secondary"
              size="icon"
              aria-label="More copy options"
            >
              <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} />
            </Button>
          </ButtonGroup>
        </Slot>
        <Slot label="ButtonGroupText + InputGroup">
          <ButtonGroup aria-label="Website address">
            <ButtonGroupText>https://</ButtonGroupText>
            <InputGroup className="w-40">
              <InputGroupInput aria-label="Domain" placeholder="example.com" />
            </InputGroup>
            <Button variant="outline">Go</Button>
          </ButtonGroup>
        </Slot>
        <Slot label="nested ButtonGroup">
          <ButtonGroup aria-label="Pages">
            <ButtonGroup>
              <Button variant="outline">1</Button>
              <Button variant="outline">2</Button>
            </ButtonGroup>
            <ButtonGroup>
              <Button variant="outline" size="icon" aria-label="Next page">
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
              </Button>
            </ButtonGroup>
          </ButtonGroup>
        </Slot>
      </Comparison>
    </>
  )
}

function BoldToggleContent() {
  return (
    <>
      <HugeiconsIcon icon={TextBoldIcon} strokeWidth={2} />
      Bold
    </>
  )
}

export function ToggleExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={3}>
        {variants.toggle.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            <Toggle variant={variant}>
              <BoldToggleContent />
            </Toggle>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Size · size" columns={3}>
        {variants.toggle.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Toggle size={size}>
              <BoldToggleContent />
            </Toggle>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={3}>
        <Slot label="off">
          <Toggle>
            <BoldToggleContent />
          </Toggle>
        </Slot>
        <Slot label="defaultPressed">
          <Toggle defaultPressed>
            <BoldToggleContent />
          </Toggle>
        </Slot>
        <Slot label="disabled">
          <Toggle disabled>
            <BoldToggleContent />
          </Toggle>
        </Slot>
      </Comparison>
    </>
  )
}

function FormatItems() {
  return (
    <>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <HugeiconsIcon icon={TextBoldIcon} strokeWidth={2} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <HugeiconsIcon icon={TextItalicIcon} strokeWidth={2} />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <HugeiconsIcon icon={TextUnderlineIcon} strokeWidth={2} />
      </ToggleGroupItem>
    </>
  )
}

export function ToggleGroupExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={4}>
        {variants.toggle.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            <ToggleGroup
              variant={variant}
              aria-label="Text format"
              defaultValue={["bold"]}
            >
              <FormatItems />
            </ToggleGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Size · size" columns={4}>
        {variants.toggle.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <ToggleGroup
              size={size}
              aria-label="Text format"
              defaultValue={["bold"]}
            >
              <FormatItems />
            </ToggleGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title='Spacing · spacing (variant="outline")' columns={4}>
        {variants.toggleGroup.spacing.map((spacing) => (
          <Slot key={spacing} label={`spacing={${spacing}}`}>
            <ToggleGroup
              variant="outline"
              spacing={spacing}
              aria-label="Text format"
              defaultValue={["bold"]}
            >
              <FormatItems />
            </ToggleGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Orientation · orientation" columns={4}>
        {variants.toggleGroup.orientation.map((orientation) => (
          <Slot key={orientation} label={`orientation="${orientation}"`}>
            <ToggleGroup
              orientation={orientation}
              aria-label="Text format"
              defaultValue={["bold"]}
            >
              <FormatItems />
            </ToggleGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Selection · multiple" columns={4}>
        <Slot label="single">
          <ToggleGroup aria-label="Text format" defaultValue={["bold"]}>
            <FormatItems />
          </ToggleGroup>
        </Slot>
        <Slot label="multiple">
          <ToggleGroup
            multiple
            aria-label="Text format"
            defaultValue={["bold"]}
          >
            <FormatItems />
          </ToggleGroup>
        </Slot>
        <Slot label="disabled">
          <ToggleGroup
            disabled
            aria-label="Text format"
            defaultValue={["bold"]}
          >
            <FormatItems />
          </ToggleGroup>
        </Slot>
      </Comparison>
    </>
  )
}

export function BadgeExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={9}>
        {variants.badge.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            <Badge variant={variant}>Beta</Badge>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={6}>
        <Slot label='data-icon="inline-start"'>
          <Badge>
            <HugeiconsIcon
              icon={CommandIcon}
              strokeWidth={2}
              data-icon="inline-start"
            />
            Beta
          </Badge>
        </Slot>
        <Slot label="render={<a />}">
          <Badge render={<a href="#group-button" />}>Beta</Badge>
        </Slot>
        <Slot label="with Spinner">
          <Badge variant="secondary">
            <Spinner data-icon="inline-start" />
            Syncing
          </Badge>
        </Slot>
        <Slot label="number">
          <Badge className="tabular-nums">8</Badge>
        </Slot>
      </Comparison>
    </>
  )
}

export function KbdExamples() {
  return (
    <Comparison title="Composition" columns={4}>
      <Slot label="Kbd">
        <Kbd>Esc</Kbd>
      </Slot>
      <Slot label="KbdGroup">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Slot>
      <Slot label="in text">
        <p className="text-sm text-muted-foreground">
          Press <Kbd>/</Kbd> to search
        </p>
      </Slot>
      <Slot label="in TooltipContent">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            Save
          </TooltipTrigger>
          <TooltipContent>
            Save draft <Kbd>⌘S</Kbd>
          </TooltipContent>
        </Tooltip>
      </Slot>
    </Comparison>
  )
}

export function SpinnerExamples() {
  return (
    <Comparison title="Composition" columns={4}>
      <Slot label="default">
        <Spinner />
      </Slot>
      <Slot label='className="size-6"'>
        <Spinner className="size-6" />
      </Slot>
      <Slot label="in Button (disabled)">
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Saving
        </Button>
      </Slot>
      <Slot label="in Badge">
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          Queued
        </Badge>
      </Slot>
    </Comparison>
  )
}
