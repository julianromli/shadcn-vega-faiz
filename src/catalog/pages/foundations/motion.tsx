import * as React from "react"
import { motion, type Transition } from "motion/react"

import { Button } from "@/components/ui/button"
import { useMeasured } from "@/catalog/measure"
import { PageSection } from "@/catalog/pages/page"
import { knobSpring, pillSpring } from "@/lib/motion"
import { cn } from "@/lib/utils"

// One tile per duration and easing pair, named after what uses it. A tile
// moves a dot across its track only when pressed, so nothing on the page
// loops. The timing shown is read from the dot. Tiles stay playable under
// reduced motion: pressing is asking.

const curves = [
  {
    name: "Hover, press, popup open",
    use: "Buttons, menus, popovers, selects, tooltips",
    className: "duration-150 ease-out",
  },
  {
    name: "Popup close",
    use: "Menus, popovers, tooltips",
    className: "duration-120 ease-out",
  },
  {
    name: "Sheet and drawer",
    use: "Panels sliding from an edge",
    className: "duration-200 ease-out",
  },
  {
    name: "Sidebar",
    use: "Collapsing the sidebar",
    className: "duration-220 ease-out",
  },
  {
    name: "Dialog",
    use: "Rises 16px with a 4px blur",
    className: "duration-240 ease-out",
  },
] as const

const springs: { name: string; use: string; transition: Transition }[] = [
  {
    name: "Sliding pill",
    use: "Tabs and segmented toggle groups",
    transition: pillSpring,
  },
  { name: "Switch knob", use: "Switch", transition: knobSpring },
]

export function MotionPage() {
  return (
    <>
      <PageSection
        title="Durations and easing"
        description="One strong ease-out curve for anything the user causes. Press a tile to play it."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {curves.map((curve) => (
            <CurveTile key={curve.name} {...curve} />
          ))}
          <FieldEdgeTile />
        </div>
      </PageSection>
      <PageSection
        title="Springs"
        description="Springs come from Motion, written as bounce and duration."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {springs.map((spring) => (
            <SpringTile key={spring.name} {...spring} />
          ))}
        </div>
      </PageSection>
    </>
  )
}

function Tile({
  name,
  use,
  timing,
  onPlay,
  children,
}: {
  name: string
  use: string
  timing: string | null
  onPlay: () => void
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 rounded-lg bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm">{name}</span>
          <span className="text-xs text-muted-foreground">{use}</span>
        </div>
        <Button size="sm" variant="outline" onClick={onPlay}>
          Play
        </Button>
      </div>
      <div className="relative h-6 rounded-full bg-muted">{children}</div>
      <p className="min-h-4 font-mono text-xs text-muted-foreground">
        {timing}
      </p>
    </div>
  )
}

// The theme provider pauses every transition for two frames when it
// applies a theme, so timings are read through useMeasured, which waits.
function readTiming(element: HTMLElement) {
  const style = getComputedStyle(element)
  return {
    duration: style.transitionDuration,
    easing: style.transitionTimingFunction,
  }
}

function formatTiming(timing: { duration: string; easing: string } | null) {
  return timing && `${timing.duration} ${timing.easing}`
}

function CurveTile({
  name,
  use,
  className,
}: {
  name: string
  use: string
  className: string
}) {
  const [end, setEnd] = React.useState(false)
  const [ref, timing] = useMeasured(readTiming)

  return (
    <Tile
      name={name}
      use={use}
      timing={formatTiming(timing)}
      onPlay={() => setEnd((value) => !value)}
    >
      <Dot
        ref={ref as React.RefObject<HTMLDivElement>}
        end={end}
        className={cn("transition-[left,translate]", className)}
      />
    </Tile>
  )
}

// The field edge's timing lives in the field-surface utility. A hidden
// field-surface element reports it, and the dot borrows it.
function FieldEdgeTile() {
  const [end, setEnd] = React.useState(false)
  const [probe, timing] = useMeasured(readTiming)

  return (
    <Tile
      name="Field edge"
      use="Hover and focus on every field"
      timing={formatTiming(timing)}
      onPlay={() => setEnd((value) => !value)}
    >
      <div
        ref={probe as React.RefObject<HTMLDivElement>}
        aria-hidden
        className="hidden field-surface"
      />
      <Dot
        end={end}
        className="transition-[left,translate]"
        style={
          timing
            ? {
                transitionDuration: timing.duration,
                transitionTimingFunction: timing.easing,
              }
            : undefined
        }
      />
    </Tile>
  )
}

function Dot({
  end,
  className,
  style,
  ref,
}: {
  end: boolean
  className?: string
  style?: React.CSSProperties
  ref?: React.Ref<HTMLDivElement>
}) {
  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        "absolute top-1 size-4 rounded-full bg-primary shadow-primary",
        end ? "left-[calc(100%-1.25rem)]" : "left-1",
        className
      )}
    />
  )
}

function SpringTile({
  name,
  use,
  transition,
}: {
  name: string
  use: string
  transition: Transition
}) {
  const [end, setEnd] = React.useState(false)
  const track = React.useRef<HTMLDivElement>(null)
  const [distance, setDistance] = React.useState(0)

  React.useLayoutEffect(() => {
    const element = track.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      setDistance(element.clientWidth - 24)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const { bounce, duration } = transition as {
    bounce?: number
    duration?: number
  }

  return (
    <Tile
      name={name}
      use={use}
      timing={`spring bounce ${bounce} duration ${duration}s`}
      onPlay={() => setEnd((value) => !value)}
    >
      <div ref={track} className="absolute inset-0">
        <motion.div
          className="absolute top-1 left-1 size-4 rounded-full bg-primary shadow-primary"
          animate={{ x: end ? distance : 0 }}
          transition={transition}
        />
      </div>
    </Tile>
  )
}
