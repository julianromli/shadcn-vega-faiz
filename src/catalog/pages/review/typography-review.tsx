import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Rocket01Icon } from "@hugeicons/core-free-icons"
import interWghtUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { OtpInput } from "@/components/ui/otp-input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TagInput } from "@/components/ui/tag-input"
import { TextField } from "@/components/ui/text-field"
import { SampleQuestionnaire } from "@/catalog/examples/chat"
import { SampleCodeBlock } from "@/catalog/examples/data"
import { useMeasured } from "@/catalog/measure"
import { Page, PageSection } from "@/catalog/pages/page"
import { Compare } from "@/catalog/pages/review/compare"

// The typography review, kept as a record. Every finding was approved and
// applied. "After" is the system as it is now; "Before" reproduces the old
// system with CSS scoped to its panel.

const findings = [
  { id: "synthesis", title: "Synthesized italic" },
  { id: "weights", title: "Weight names that lie" },
  { id: "opsz", title: "Inter without optical sizes" },
  { id: "fallback", title: "Fallback font metrics" },
  { id: "scale", title: "Body and caption sizes" },
  { id: "mono", title: "Monospace typeface and inline code" },
  { id: "tracking", title: "Tracking on control labels" },
  { id: "calendar", title: "Calendar weekdays and day numbers" },
  { id: "key-hint", title: "Questionnaire key hints" },
  { id: "affectui", title: "Off-scale values in affectUI fields" },
  { id: "title-wrap", title: "Unbalanced titles" },
  { id: "description-wrap", title: "Balanced paragraphs" },
  { id: "label-leading", title: "Label line height" },
  { id: "empty-title", title: "Empty state title" },
  { id: "links", title: "Link underlines" },
  { id: "headings", title: "Catalog headings" },
] as const

// The weight-axis-only Inter the system used before, under its own name.
const fontFaces = `
@font-face {
  font-family: "Inter Wght Preview";
  src: url("${interWghtUrl}") format("woff2-variations");
  font-weight: 100 900;
  font-display: swap;
}
`

// The old link styles: default 1px lines at mixed offsets, and a link
// button with no line until hovered.
const oldLinkCss = `
& a, & .review-link {
  text-decoration-thickness: auto;
  text-decoration-color: currentColor;
}
& [data-slot=field-description] a { text-underline-offset: 4px; }
& [data-slot=alert-description] a { text-underline-offset: 3px; }
& .review-link { text-decoration-line: none; text-underline-offset: 4px; }
& .review-link:hover { text-decoration-line: underline; }
`

const oldCaptionCss =
  "& .text-xs{font-size:12px;line-height:16px;letter-spacing:0} & .ui-tfc__message{font-size:12px;letter-spacing:0}"

export function TypographyReviewPage() {
  return (
    <Page
      title="Typography review"
      description="Every finding from the typography review, all approved and applied. “After” is the system as it is now; “Before” reproduces the old system in that panel only."
    >
      <style>{fontFaces}</style>
      <PageSection title="Findings">
        <ol className="grid max-w-3xl grid-cols-1 gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
          {findings.map((finding, index) => (
            <li key={finding.id} className="flex items-baseline gap-2">
              <span className="w-5 shrink-0 text-right text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              <a
                href={`#section-${finding.id}`}
                className="rounded-sm outline-offset-2 hover:underline focus-visible:outline-2"
              >
                {finding.title}
              </a>
            </li>
          ))}
        </ol>
      </PageSection>

      <Compare
        id="synthesis"
        title="Synthesized italic"
        kind="applied"
        where="src/index.css (html)"
        rule="Only upright Inter is loaded, so any italic was a slanted fake. font-synthesis: none makes a missing style show as upright text instead of a quiet imitation."
        variants={[
          {
            label: "Before",
            note: "The browser slanted the upright glyphs.",
            css: "&{font-synthesis:auto}",
            children: <SynthesisSample />,
          },
          {
            label: "After",
            note: "font-synthesis: none on html.",
            children: <SynthesisSample />,
          },
        ]}
      />

      <Compare
        id="weights"
        title="Weight names that lie"
        kind="applied"
        where="src/index.css, breadcrumb, calendar, field, item"
        rule="font-normal and font-semibold were remapped to 500, so a class no longer said what rendered. The real scale is back, and components use font-medium: one weight, honest names."
        variants={[
          {
            label: "Before",
            note: "Three classes, one weight.",
            css: "& .font-normal, & .font-semibold{font-weight:500}",
            children: <WeightSample />,
          },
          {
            label: "After",
            note: "Each class renders its own weight.",
            children: <WeightSample />,
          },
        ]}
      />

      <Compare
        id="opsz"
        title="Inter without optical sizes"
        kind="applied"
        where="src/index.css (@fontsource-variable/inter/opsz.css)"
        rule="The old import had only the weight axis. Inter’s optical-size axis draws tighter, finer display cuts at large sizes and a sturdier text cut at small ones; the browser picks the size on its own."
        variants={[
          {
            label: "Before",
            note: "Inter, weight axis only.",
            css: '& *{font-family:"Inter Wght Preview", var(--font-sans)}',
            children: <OpszSample />,
          },
          {
            label: "After",
            note: "Inter with the opsz axis.",
            children: <OpszSample />,
          },
        ]}
      />

      <Compare
        id="fallback"
        title="Fallback font metrics"
        kind="applied"
        where="src/index.css (Inter Fallback, --font-sans)"
        rule="Until Inter loads, text renders in the fallback. The plain sans-serif is narrower, so lines re-wrap and the page shifts when Inter arrives; the Inter Fallback face is scaled to Inter’s metrics. Black is Inter; red is the fallback, drawn on top."
        variants={[
          {
            label: "Before",
            note: "font-family: 'Inter Variable', sans-serif",
            children: <FallbackSample family="sans-serif" />,
          },
          {
            label: "After",
            note: "'Inter Fallback': local Arial with size-adjust and ascent/descent overrides.",
            children: <FallbackSample family='"Inter Fallback", sans-serif' />,
          },
        ]}
      />

      <Compare
        id="scale"
        title="Body and caption sizes"
        kind="applied"
        where="src/index.css (--text-xs) and affectUI field captions"
        rule="Body (13px) and caption (12px) differed by 1.08×, so at a squint they read as one size. Option A was chosen: body stays 13/20, captions drop to 11/16 with +0.02em tracking, including the affectUI field hints, counts and “Optional” labels."
        variants={[
          {
            label: "Before: 13 / 12",
            note: "Body 13/20, caption 12/16.",
            css: oldCaptionCss,
            children: <ScaleSample />,
          },
          {
            label: "A: 13 / 11 (applied)",
            note: "Captions 11/16 with +0.02em tracking.",
            children: <ScaleSample />,
          },
          {
            label: "B: 14 / 12 (not chosen)",
            note: "Body and fields 14/20, captions 12/16.",
            css: `${oldCaptionCss} & .text-sm{font-size:14px;line-height:20px} & .ui-tfc__label, & .ui-tfc__input{font-size:14px}`,
            children: <ScaleSample />,
          },
        ]}
      />

      <Compare
        id="mono"
        title="Monospace typeface and inline code"
        kind="applied"
        where="src/index.css (--font-mono, code)"
        rule="Paper Mono (paper.design/mono, OFL 1.1) is the system’s mono. Before, font-mono fell back to ui-monospace, a different font on every OS. Inline code in a sentence is now 0.95em of the text around it, so the x-heights line up."
        variants={[
          {
            label: "Before",
            note: "ui-monospace; inline code at a fixed 12px.",
            css: "& .font-mono, & .font-mono *, & code{font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace} & p > code{font-size:12px}",
            children: <MonoSample />,
          },
          {
            label: "After",
            note: "Paper Mono; inline code at 0.95em.",
            children: <MonoSample />,
          },
        ]}
      />

      <Compare
        id="tracking"
        title="Tracking on control labels"
        kind="applied"
        where="button.tsx, toggle.tsx, tabs.tsx, menubar.tsx, navigation-menu.tsx"
        rule="Buttons, toggles and tabs set tracking-[-0.01em] at 13px; fields, menus and body text didn’t, so a field and a button side by side set the same text two ways. Reading sizes get no tracking."
        variants={[
          {
            label: "Before",
            note: "Button and tab labels at -0.01em.",
            css: "& button{letter-spacing:-0.01em}",
            children: <TrackingSample />,
          },
          {
            label: "After",
            note: "No tracking.",
            children: <TrackingSample />,
          },
        ]}
      />

      <Compare
        id="calendar"
        title="Calendar weekdays and day numbers"
        kind="applied"
        where="calendar.tsx"
        rule="Weekday labels used text-[0.8rem] (12.8px), off the scale. Day numbers used proportional figures, so 11 was narrower than 18 in the same column."
        variants={[
          {
            label: "Before",
            note: "12.8px weekdays, proportional days.",
            css: "& th{font-size:12.8px;letter-spacing:0} & *{font-variant-numeric:normal}",
            children: <CalendarSample />,
          },
          {
            label: "After",
            note: "text-xs weekdays, tabular-nums days.",
            children: <CalendarSample />,
          },
        ]}
      />

      <Compare
        id="key-hint"
        title="Questionnaire key hints"
        kind="applied"
        where="questionnaire.tsx"
        rule="The key hint was font-mono at 10px, below the 11px floor, while Kbd, the same idea, is the sans. One key, one look."
        variants={[
          {
            label: "Before",
            note: "Mono 10px. Kbd shown for reference.",
            css: "& [data-slot=questionnaire-choice-shortcut]{font-family:var(--font-mono);font-size:10px;line-height:1;letter-spacing:0;width:20px;height:20px;min-width:0;padding:0}",
            children: <KeyHintSample />,
          },
          {
            label: "After",
            note: "The Kbd style.",
            children: <KeyHintSample />,
          },
        ]}
      />

      <Compare
        id="affectui"
        title="Off-scale values in affectUI fields"
        kind="applied"
        where="src/index.css (overrides; the affectUI files stay identical to upstream)"
        rule="OTP digits were weight 400, the only 400 text in the system; they are now 500. Tag chips were 12.5px; with captions at 11px, 12px is off the scale too, so chips take the field’s 13px. Date-picker weekdays went from 10px to 11px."
        variants={[
          {
            label: "Before",
            note: "OTP 400; chips 12.5px.",
            css: "& .ui-otpc{font-weight:400} & .ui-tagc__chip{font-size:12.5px}",
            children: <AffectSample />,
          },
          {
            label: "After",
            note: "OTP 500; chips 13px.",
            children: <AffectSample />,
          },
        ]}
      />

      <Compare
        id="title-wrap"
        title="Unbalanced titles"
        kind="applied"
        where="card.tsx, dialog.tsx, sheet.tsx, popover.tsx"
        rule="A long title wrapped greedily and could strand one word on its last line. text-balance evens the lines."
        variants={[
          {
            label: "Before",
            css: "& [data-slot=card-title]{text-wrap:wrap}",
            children: <TitleWrapSample />,
          },
          {
            label: "After",
            note: "text-balance on the title.",
            children: <TitleWrapSample />,
          },
        ]}
      />

      <Compare
        id="description-wrap"
        title="Balanced paragraphs"
        kind="applied"
        where="alert.tsx, alert-dialog.tsx, dialog.tsx"
        rule="Below 768px these descriptions used text-balance, which shortens every line of a paragraph to match. They now use text-pretty at every width."
        variants={[
          {
            label: "Before (below 768px)",
            note: "text-balance.",
            css: "& [data-slot=alert-description]{text-wrap:balance}",
            children: <DescriptionWrapSample />,
          },
          {
            label: "After",
            note: "text-pretty.",
            children: <DescriptionWrapSample />,
          },
        ]}
      />

      <Compare
        id="label-leading"
        title="Label line height"
        kind="applied"
        where="label.tsx"
        rule="Label set leading-none, so a label that wrapped to two lines collided with itself."
        variants={[
          {
            label: "Before",
            note: "line-height: 1.",
            css: "& [data-slot=label]{line-height:1}",
            children: <LabelSample />,
          },
          {
            label: "After",
            note: "leading-5 (20px).",
            children: <LabelSample />,
          },
        ]}
      />

      <Compare
        id="empty-title"
        title="Empty state title"
        kind="applied"
        where="empty.tsx (EmptyTitle)"
        rule="The title was text-sm in the same weight as its description, so only colour separated them. With one weight, a heading needs size."
        variants={[
          {
            label: "Before",
            note: "13px, same as the description.",
            css: "& [data-slot=empty-title]{font-size:13px;line-height:20px}",
            children: <EmptySample />,
          },
          {
            label: "After",
            note: "text-base (16/24).",
            children: <EmptySample />,
          },
        ]}
      />

      <Compare
        id="links"
        title="Link underlines"
        kind="applied"
        where="src/index.css (link-underline); field, alert, dialog, alert-dialog, empty, item, accordion, marker, button, badge"
        rule="Links mixed 3px and 4px offsets at the default 1px thickness, and the link button had no underline until hovered. One link-underline utility now: 0.09em thick, 0.2em offset, a quiet tint that firms up on hover."
        variants={[
          {
            label: "Before",
            note: "Hover the links to compare.",
            css: oldLinkCss,
            children: <LinkSample />,
          },
          {
            label: "After",
            note: "link-underline.",
            children: <LinkSample />,
          },
        ]}
      />

      <Compare
        id="headings"
        title="Catalog headings"
        kind="applied"
        where="src/catalog/pages/page.tsx"
        rule="The 48px title used Tailwind’s line height of 1, and every heading used the same -0.025em tracking. Display type now sits at 1.08, a 36px title at 1.15, and tracking tightens with size."
        variants={[
          {
            label: "Before",
            note: "leading 1 / 1.11, tracking -0.025em at every size.",
            children: (
              <HeadingSample
                h1="text-5xl tracking-tight"
                h1Small="text-4xl tracking-tight"
                h2="text-2xl tracking-tight"
              />
            ),
          },
          {
            label: "After",
            note: "48px: 1.08 / -0.03em. 36px: 1.15 / -0.02em. 24px: -0.01em.",
            children: (
              <HeadingSample
                h1="text-5xl/[1.08] tracking-[-0.03em]"
                h1Small="text-4xl/[1.15] tracking-[-0.02em]"
                h2="text-2xl tracking-[-0.01em]"
              />
            ),
          },
        ]}
      />
    </Page>
  )
}

// ---- Samples. Each one is the same markup in every panel. ----

function Reading({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs text-muted-foreground">{children}</p>
}

function SynthesisSample() {
  return (
    <>
      <p className="max-w-[44ch] text-sm">
        Deployments run on <em>every</em> push to <em>main</em>, unless you
        pause them in settings.
      </p>
      <p className="text-2xl tracking-tight">
        Ship <em>faster</em> with previews
      </p>
    </>
  )
}

function MeasuredWeight({
  className,
  label,
}: {
  className: string
  label: string
}) {
  const [ref, weight] = useMeasured(
    (element) => getComputedStyle(element).fontWeight
  )
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span
        ref={ref as React.RefObject<HTMLSpanElement>}
        className={`text-base ${className}`}
      >
        Deployments
      </span>
      <Reading>
        {label} → {weight}
      </Reading>
    </div>
  )
}

function WeightSample() {
  return (
    <div className="flex flex-col gap-2">
      <MeasuredWeight className="font-normal" label="font-normal" />
      <MeasuredWeight className="font-medium" label="font-medium" />
      <MeasuredWeight className="font-semibold" label="font-semibold" />
      <MeasuredWeight className="font-bold" label="font-bold" />
    </div>
  )
}

function OpszSample() {
  return (
    <>
      <p className="text-5xl/[1.08] tracking-tight">Project settings</p>
      <p className="text-2xl tracking-tight">Delete this project?</p>
      <p className="max-w-[48ch] text-sm">
        Preview deployments are created for every branch you push. Each one gets
        its own URL, so reviewers can open the change first.
      </p>
      <p className="text-xs text-muted-foreground">
        Last deployed 4 minutes ago · 1,118 ms
      </p>
    </>
  )
}

function FallbackSample({ family }: { family: string }) {
  const lines = [
    { className: "text-3xl tracking-tight", text: "Project settings" },
    {
      className: "max-w-[34ch] text-sm",
      text: "Preview deployments are created for every branch you push, so reviewers can open the change first.",
    },
  ]
  // The same title on one line in each face, to compare their widths.
  const [ref, ratio] = useMeasured((wrapper) => {
    const inter = wrapper.querySelector<HTMLElement>("[data-probe=inter]")
    const fallback = wrapper.querySelector<HTMLElement>("[data-probe=fallback]")
    if (!inter || !fallback) return null
    return (fallback.offsetWidth / inter.offsetWidth) * 100
  })

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="flex flex-col gap-5"
    >
      {lines.map((line) => (
        <div key={line.text} className="grid">
          <p className={`${line.className} [grid-area:1/1]`}>{line.text}</p>
          <p
            aria-hidden
            className={`${line.className} text-destructive opacity-70 [grid-area:1/1]`}
            style={{ fontFamily: family }}
          >
            {line.text}
          </p>
        </div>
      ))}
      <div aria-hidden className="invisible absolute text-sm whitespace-nowrap">
        <span data-probe="inter">{lines[1].text}</span>
        <span data-probe="fallback" style={{ fontFamily: family }}>
          {lines[1].text}
        </span>
      </div>
      {ratio !== null && (
        <Reading>
          Fallback width: {ratio.toFixed(1)}% of Inter (body line)
        </Reading>
      )}
    </div>
  )
}

const deployments = [
  { name: "acme-storefront", meta: "main · 4 minutes ago", status: "Ready" },
  { name: "acme-docs", meta: "develop · 2 hours ago", status: "Building" },
  { name: "acme-api", meta: "main · yesterday", status: "Ready" },
] as const

function ScaleSample() {
  return (
    <>
      <Card size="sm">
        <CardHeader>
          <CardTitle>Deployments</CardTitle>
          <CardDescription>
            Production and preview, newest first.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {deployments.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm">{row.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {row.meta}
                </span>
              </div>
              <Badge variant={row.status === "Ready" ? "success" : "secondary"}>
                {row.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
      <TextField
        label="Project name"
        hint="Used in URLs and the dashboard."
        defaultValue="acme-storefront"
      />
    </>
  )
}

function MonoSample() {
  return (
    <>
      <p className="text-sm">
        Set <code>NEXT_PUBLIC_API_URL</code> before the build runs on{" "}
        <code>main</code>.
      </p>
      <SampleCodeBlock size="sm" />
      <p className="font-mono text-xs text-muted-foreground">
        variant="outline" · size="sm" · 0123456789
      </p>
    </>
  )
}

function TrackingSample() {
  return (
    <>
      <div className="flex items-end gap-2">
        <TextField
          className="flex-1"
          aria-label="Project name"
          defaultValue="Save changes"
        />
        <Button>Save changes</Button>
      </div>
      <Tabs defaultValue="general">
        <TabsList aria-label="Settings sections">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="domains">Domains</TabsTrigger>
          <TabsTrigger value="env">Environment</TabsTrigger>
        </TabsList>
      </Tabs>
    </>
  )
}

function CalendarSample() {
  return (
    <div className="flex justify-center">
      <Calendar mode="single" defaultValue="2026-11-18" />
    </div>
  )
}

function KeyHintSample() {
  return (
    <>
      <SampleQuestionnaire shortcuts="letters" />
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        Kbd for reference: <Kbd>A</Kbd>
      </div>
    </>
  )
}

function AffectSample() {
  return (
    <>
      <OtpInput defaultValue="482913" aria-label="Verification code" />
      <TagInput
        aria-label="Domains"
        defaultValue={["acme.store", "www.acme.store", "docs.acme.store"]}
      />
    </>
  )
}

function TitleWrapSample() {
  return (
    <Card size="sm" className="w-full max-w-72">
      <CardHeader>
        <CardTitle>Move acme-storefront to the Design Systems team</CardTitle>
        <CardDescription>Deployments and domains move with it.</CardDescription>
      </CardHeader>
    </Card>
  )
}

function DescriptionWrapSample() {
  return (
    <Alert className="max-w-80">
      <AlertTitle>Build finished with warnings</AlertTitle>
      <AlertDescription>
        Two images in the hero section are larger than one megabyte, which slows
        the first load on phones. Compress them before the next release.
      </AlertDescription>
    </Alert>
  )
}

function LabelSample() {
  return (
    <Label className="max-w-64">
      <Checkbox defaultChecked />
      Email me when a production deployment fails or is rolled back
    </Label>
  )
}

function EmptySample() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <HugeiconsIcon icon={Rocket01Icon} strokeWidth={2} />
        </EmptyMedia>
        <EmptyTitle>No deployments yet</EmptyTitle>
        <EmptyDescription>
          Push to main to create the first one, or import a project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Import project</Button>
      </EmptyContent>
    </Empty>
  )
}

function LinkSample() {
  return (
    <>
      <Field>
        <FieldLabel htmlFor="review-domain">Domain</FieldLabel>
        <InputGroup>
          <InputGroupInput id="review-domain" defaultValue="acme.store" />
        </InputGroup>
        <FieldDescription>
          Point your DNS at us first. <a href="#">Learn about domains</a>
        </FieldDescription>
      </Field>
      <Alert>
        <AlertTitle>DNS is not set up yet</AlertTitle>
        <AlertDescription>
          Add the records to your provider, then <a href="#">check again</a>.
        </AlertDescription>
      </Alert>
      <div>
        <Button variant="link" className="review-link px-0">
          View build logs
        </Button>
      </div>
    </>
  )
}

function HeadingSample({
  h1,
  h1Small,
  h2,
}: {
  h1: string
  h1Small: string
  h2: string
}) {
  return (
    <div className="flex max-w-md flex-col gap-6">
      <p className={`${h1} text-balance`}>
        Shape and shadows for every surface
      </p>
      <p className={`${h1Small} text-balance`}>
        Shape and shadows for every surface
      </p>
      <p className={`${h2} text-balance`}>All types and sizes in comparison</p>
    </div>
  )
}
