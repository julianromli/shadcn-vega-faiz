import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
} from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"
import { visitors } from "@/components/canvas/examples/fixtures"

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-2)" },
  mobile: { label: "Mobile", color: "var(--chart-4)" },
} satisfies ChartConfig

const monthTick = (value: string) => value.slice(0, 3)

export function ChartExamples() {
  return (
    <>
      <Comparison title="Chart type (same data and config)" columns={3}>
        <Slot label="BarChart" layout="stretch">
          <ChartContainer config={chartConfig} className="h-52 w-full">
            <BarChart data={visitors} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickFormatter={monthTick}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
              <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Slot>
        <Slot label="LineChart" layout="stretch">
          <ChartContainer config={chartConfig} className="h-52 w-full">
            <LineChart data={visitors} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickFormatter={monthTick}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                dataKey="desktop"
                stroke="var(--color-desktop)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey="mobile"
                stroke="var(--color-mobile)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </Slot>
        <Slot label="AreaChart" layout="stretch">
          <ChartContainer config={chartConfig} className="h-52 w-full">
            <AreaChart data={visitors} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickFormatter={monthTick}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                dataKey="mobile"
                stackId="a"
                fill="var(--color-mobile)"
                fillOpacity={0.4}
                stroke="var(--color-mobile)"
              />
              <Area
                dataKey="desktop"
                stackId="a"
                fill="var(--color-desktop)"
                fillOpacity={0.4}
                stroke="var(--color-desktop)"
              />
            </AreaChart>
          </ChartContainer>
        </Slot>
      </Comparison>
      <Comparison
        title="Tooltip indicator · ChartTooltipContent indicator"
        columns={3}
      >
        {variants.chart.indicator.map((indicator) => (
          <Slot
            key={indicator}
            label={`indicator="${indicator}"`}
            layout="stretch"
          >
            <ChartContainer config={chartConfig} className="h-52 w-full">
              <BarChart data={visitors} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={monthTick}
                />
                <ChartTooltip
                  defaultIndex={2}
                  content={<ChartTooltipContent indicator={indicator} />}
                />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
              </BarChart>
            </ChartContainer>
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

const SAMPLE_CODE = `export function greet(name: string) {
  const message = \`Hello, \${name}!\`
  return message
}
`

const SAMPLE_ERROR = `TypeError: Cannot read properties of undefined (reading 'name')
    at greet (greet.ts:2:28)
    at main (index.ts:5:3)
`

function SampleCodeBlock({
  variant,
  size,
  code = SAMPLE_CODE,
  title = "greet.ts",
}: {
  variant?: "default" | "destructive"
  size?: "default" | "sm"
  code?: string
  title?: string
}) {
  return (
    <CodeBlock variant={variant} size={size}>
      <CodeBlockHeader>
        <CodeBlockTitle>{title}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{code}</CodeBlockContent>
    </CodeBlock>
  )
}

function HighlightedCodeBlock() {
  const lines = useHighlightedCode(SAMPLE_CODE, "tsx")

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>greet.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={SAMPLE_CODE} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export function CodeBlockExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={3}>
        {variants.codeBlock.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <SampleCodeBlock variant={variant} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Size · size" columns={3}>
        {variants.codeBlock.size.map((size) => (
          <Slot key={size} label={`size="${size}"`} layout="stretch">
            <SampleCodeBlock size={size} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Line style · CodeBlockLine variant" columns={3}>
        <Slot label="default · added · removed · highlighted" layout="stretch">
          <CodeBlock>
            <CodeBlockContent lineNumbers>
              {variants.codeBlock.lineVariant.map((variant) => (
                <CodeBlockLine key={variant} variant={variant}>
                  {`const line = "${variant}"`}
                </CodeBlockLine>
              ))}
            </CodeBlockContent>
          </CodeBlock>
        </Slot>
      </Comparison>
      <Comparison title="Content options" columns={3}>
        <Slot label="lineNumbers" layout="stretch">
          <CodeBlock>
            <CodeBlockContent lineNumbers>{SAMPLE_CODE}</CodeBlockContent>
          </CodeBlock>
        </Slot>
        <Slot label="wrap (long line)" layout="stretch">
          <CodeBlock>
            <CodeBlockContent wrap>{SAMPLE_ERROR}</CodeBlockContent>
          </CodeBlock>
        </Slot>
        <Slot label="no wrap (long line scrolls)" layout="stretch">
          <CodeBlock>
            <CodeBlockContent>{SAMPLE_ERROR}</CodeBlockContent>
          </CodeBlock>
        </Slot>
      </Comparison>
      <Comparison title="Composition" columns={3}>
        <Slot label="highlighted with useHighlightedCode" layout="stretch">
          <HighlightedCodeBlock />
        </Slot>
        <Slot label="CodeBlockFooter" layout="stretch">
          <CodeBlock>
            <CodeBlockContent>{SAMPLE_CODE}</CodeBlockContent>
            <CodeBlockFooter>Exit code 0</CodeBlockFooter>
          </CodeBlock>
        </Slot>
      </Comparison>
    </>
  )
}
