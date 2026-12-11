import { HugeiconsIcon } from "@hugeicons/react"
import {
  Copy01Icon,
  InformationCircleIcon,
  Mail01Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons"

import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"

// Every date in the samples is fixed, so the examples look the same on
// every day.
const SAMPLE_DATE = "2026-10-16"
const SAMPLE_RANGE: [string, string] = ["2026-10-12", "2026-10-16"]

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "blueberry", label: "Blueberry" },
  { value: "grapes", label: "Grapes" },
  { value: "pineapple", label: "Pineapple" },
]

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
]

const frameworkLabel = (value: string) =>
  frameworks.find((framework) => framework.value === value)?.label ?? value

export function InputExamples() {
  return (
    <>
      <Comparison title="Type · type" columns={4}>
        <Slot label='type="text"' layout="stretch">
          <Input type="text" aria-label="Name" placeholder="Ada Lovelace" />
        </Slot>
        <Slot label='type="email"' layout="stretch">
          <Input
            type="email"
            aria-label="Email"
            placeholder="ada@example.com"
          />
        </Slot>
        <Slot label='type="password"' layout="stretch">
          <Input
            type="password"
            aria-label="Password"
            defaultValue="hunter22"
          />
        </Slot>
        <Slot label='type="file"' layout="stretch">
          <Input type="file" aria-label="Attachment" />
        </Slot>
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="enabled" layout="stretch">
          <Input aria-label="Email" placeholder="ada@example.com" />
        </Slot>
        <Slot label="disabled" layout="stretch">
          <Input aria-label="Email" placeholder="ada@example.com" disabled />
        </Slot>
        <Slot label="readOnly" layout="stretch">
          <Input aria-label="Email" defaultValue="ada@example.com" readOnly />
        </Slot>
        <Slot label="aria-invalid" layout="stretch">
          <Input
            aria-label="Email"
            placeholder="ada@example.com"
            aria-invalid
          />
        </Slot>
      </Comparison>
    </>
  )
}

export function TextareaExamples() {
  return (
    <Comparison title="State" columns={3}>
      <Slot label="enabled" layout="stretch">
        <Textarea aria-label="Message" placeholder="Write a message…" />
      </Slot>
      <Slot label="disabled" layout="stretch">
        <Textarea
          aria-label="Message"
          placeholder="Write a message…"
          disabled
        />
      </Slot>
      <Slot label="aria-invalid" layout="stretch">
        <Textarea
          aria-label="Message"
          placeholder="Write a message…"
          aria-invalid
        />
      </Slot>
    </Comparison>
  )
}

export function LabelExamples() {
  return (
    <Comparison title="Composition" columns={3}>
      <Slot label="with Checkbox">
        <Label>
          <Checkbox /> Accept terms
        </Label>
      </Slot>
      <Slot label="with disabled Checkbox (peer)">
        <div className="flex items-center gap-2">
          <Checkbox id="label-disabled" disabled />
          <Label htmlFor="label-disabled">Accept terms</Label>
        </div>
      </Slot>
      <Slot label="with Input" layout="stretch">
        <div className="flex flex-col gap-2">
          <Label htmlFor="label-input">Email</Label>
          <Input id="label-input" placeholder="ada@example.com" />
        </div>
      </Slot>
    </Comparison>
  )
}

export function CheckboxExamples() {
  return (
    <>
      <Comparison title="State" columns={5}>
        <Slot label="unchecked">
          <Checkbox aria-label="Accept terms" />
        </Slot>
        <Slot label="defaultChecked">
          <Checkbox aria-label="Accept terms" defaultChecked />
        </Slot>
        <Slot label="indeterminate">
          <Checkbox aria-label="Accept terms" defaultChecked="indeterminate" />
        </Slot>
        <Slot label="disabled">
          <Checkbox aria-label="Accept terms" disabled />
        </Slot>
        <Slot label="aria-invalid">
          <Checkbox aria-label="Accept terms" aria-invalid />
        </Slot>
      </Comparison>
      <Comparison title="Composition" columns={5}>
        <Slot label="with Label">
          <Label>
            <Checkbox /> Accept terms
          </Label>
        </Slot>
        <Slot label="in Field (horizontal)" layout="stretch">
          <Field orientation="horizontal">
            <Checkbox id="checkbox-field" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="checkbox-field">Accept terms</FieldLabel>
              <FieldDescription>
                You agree to the terms of use.
              </FieldDescription>
            </FieldContent>
          </Field>
        </Slot>
      </Comparison>
    </>
  )
}

function PlanRadios({ disabledValue }: { disabledValue?: string }) {
  return (
    <>
      {["Starter", "Pro", "Team"].map((plan) => (
        <Label key={plan}>
          <RadioGroupItem
            value={plan.toLowerCase()}
            disabled={plan.toLowerCase() === disabledValue}
          />
          {plan}
        </Label>
      ))}
    </>
  )
}

export function RadioGroupExamples() {
  return (
    <Comparison title="State" columns={4}>
      <Slot label="enabled">
        <RadioGroup aria-label="Plan" defaultValue="pro">
          <PlanRadios />
        </RadioGroup>
      </Slot>
      <Slot label="one item disabled">
        <RadioGroup aria-label="Plan" defaultValue="pro">
          <PlanRadios disabledValue="team" />
        </RadioGroup>
      </Slot>
      <Slot label="disabled">
        <RadioGroup aria-label="Plan" defaultValue="pro" disabled>
          <PlanRadios />
        </RadioGroup>
      </Slot>
      <Slot label="aria-invalid">
        <RadioGroup aria-label="Plan" aria-invalid>
          <PlanRadios />
        </RadioGroup>
      </Slot>
    </Comparison>
  )
}

export function SwitchExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={4}>
        {variants.switch.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Switch size={size} aria-label="Airplane mode" defaultChecked />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="off">
          <Switch aria-label="Airplane mode" />
        </Slot>
        <Slot label="defaultChecked">
          <Switch aria-label="Airplane mode" defaultChecked />
        </Slot>
        <Slot label="disabled">
          <Switch aria-label="Airplane mode" disabled />
        </Slot>
        <Slot label="aria-invalid">
          <Switch aria-label="Airplane mode" aria-invalid />
        </Slot>
      </Comparison>
      <Comparison title="Composition" columns={4}>
        <Slot label="with Label">
          <Label>
            <Switch /> Airplane mode
          </Label>
        </Slot>
      </Comparison>
    </>
  )
}

export function SliderExamples() {
  return (
    <>
      <Comparison title="Thumbs · defaultValue" columns={3}>
        <Slot label="defaultValue={[50]}" layout="stretch">
          <Slider aria-label="Volume" defaultValue={[50]} />
        </Slot>
        <Slot label="defaultValue={[25, 75]}" layout="stretch">
          <Slider aria-label="Price range" defaultValue={[25, 75]} />
        </Slot>
      </Comparison>
      <Comparison title="Orientation · orientation" columns={3}>
        <Slot
          label='orientation="horizontal"'
          layout="stretch"
          className="h-40"
        >
          <Slider
            aria-label="Volume"
            defaultValue={[50]}
            orientation="horizontal"
          />
        </Slot>
        <Slot label='orientation="vertical"' className="h-40">
          <Slider
            aria-label="Volume"
            defaultValue={[50]}
            orientation="vertical"
          />
        </Slot>
      </Comparison>
      <Comparison title="State" columns={3}>
        <Slot label="enabled" layout="stretch">
          <Slider aria-label="Volume" defaultValue={[50]} />
        </Slot>
        <Slot label="disabled" layout="stretch">
          <Slider aria-label="Volume" defaultValue={[50]} disabled />
        </Slot>
        <Slot label="step={10}" layout="stretch">
          <Slider aria-label="Volume" defaultValue={[50]} step={10} />
        </Slot>
      </Comparison>
    </>
  )
}

function FruitSelect({
  size,
  disabled,
  invalid,
  alignItemWithTrigger,
}: {
  size?: "sm" | "default"
  disabled?: boolean
  invalid?: boolean
  alignItemWithTrigger?: boolean
}) {
  return (
    <Select placeholder="Select a fruit" disabled={disabled}>
      <SelectTrigger
        size={size}
        aria-label="Fruit"
        aria-invalid={invalid}
        className="w-44"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={alignItemWithTrigger}>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="leek" disabled>
            Leek
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function SelectExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={4}>
        {variants.select.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <FruitSelect size={size} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Placement · alignItemWithTrigger" columns={4}>
        <Slot label="alignItemWithTrigger={true}">
          <FruitSelect alignItemWithTrigger />
        </Slot>
        <Slot label="alignItemWithTrigger={false}">
          <FruitSelect alignItemWithTrigger={false} />
        </Slot>
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="enabled">
          <FruitSelect />
        </Slot>
        <Slot label="disabled">
          <FruitSelect disabled />
        </Slot>
        <Slot label="aria-invalid">
          <FruitSelect invalid />
        </Slot>
      </Comparison>
    </>
  )
}

function FruitOptions() {
  return (
    <>
      <NativeSelectOption value="">Select a fruit</NativeSelectOption>
      {fruits.map((fruit) => (
        <NativeSelectOption key={fruit.value} value={fruit.value}>
          {fruit.label}
        </NativeSelectOption>
      ))}
    </>
  )
}

export function NativeSelectExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={4}>
        {variants.nativeSelect.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <NativeSelect size={size} aria-label="Fruit">
              <FruitOptions />
            </NativeSelect>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="enabled">
          <NativeSelect aria-label="Fruit">
            <FruitOptions />
          </NativeSelect>
        </Slot>
        <Slot label="disabled">
          <NativeSelect aria-label="Fruit" disabled>
            <FruitOptions />
          </NativeSelect>
        </Slot>
        <Slot label="aria-invalid">
          <NativeSelect aria-label="Fruit" aria-invalid>
            <FruitOptions />
          </NativeSelect>
        </Slot>
      </Comparison>
      <Comparison title="Composition" columns={4}>
        <Slot label="NativeSelectOptGroup">
          <NativeSelect aria-label="Food">
            <NativeSelectOptGroup label="Fruits">
              <NativeSelectOption value="apple">Apple</NativeSelectOption>
              <NativeSelectOption value="banana">Banana</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Vegetables">
              <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </Slot>
      </Comparison>
    </>
  )
}

function FrameworkItems() {
  return (
    <>
      <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
      <ComboboxList>
        {frameworks.map((framework) => (
          <ComboboxItem
            key={framework.value}
            value={framework.value}
            label={framework.label}
          >
            {framework.label}
          </ComboboxItem>
        ))}
      </ComboboxList>
    </>
  )
}

function FrameworkChips() {
  const anchor = useComboboxAnchor()

  return (
    <Combobox
      multiple
      defaultValue={["next", "astro"]}
      itemToLabel={frameworkLabel}
    >
      <ComboboxChips ref={anchor} className="w-72">
        <ComboboxValue>
          {(value: string[]) =>
            value.map((item) => (
              <ComboboxChip key={item} value={item}>
                {frameworkLabel(item)}
              </ComboboxChip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput
          aria-label="Frameworks"
          placeholder="Add framework"
        />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <FrameworkItems />
      </ComboboxContent>
    </Combobox>
  )
}

export function ComboboxExamples() {
  return (
    <>
      <Comparison title="Input controls · showTrigger / showClear" columns={4}>
        <Slot label="showTrigger (default)">
          <Combobox>
            <ComboboxInput
              aria-label="Framework"
              placeholder="Select a framework"
            />
            <ComboboxContent>
              <FrameworkItems />
            </ComboboxContent>
          </Combobox>
        </Slot>
        <Slot label="showClear">
          <Combobox defaultValue="next">
            <ComboboxInput
              aria-label="Framework"
              placeholder="Select a framework"
              showClear
            />
            <ComboboxContent>
              <FrameworkItems />
            </ComboboxContent>
          </Combobox>
        </Slot>
        <Slot label="showTrigger={false}">
          <Combobox>
            <ComboboxInput
              aria-label="Framework"
              placeholder="Select a framework"
              showTrigger={false}
            />
            <ComboboxContent>
              <FrameworkItems />
            </ComboboxContent>
          </Combobox>
        </Slot>
        <Slot label="disabled">
          <Combobox>
            <ComboboxInput
              aria-label="Framework"
              placeholder="Select a framework"
              disabled
            />
            <ComboboxContent>
              <FrameworkItems />
            </ComboboxContent>
          </Combobox>
        </Slot>
      </Comparison>
      <Comparison title="Selection · multiple" columns={4}>
        <Slot label="multiple + ComboboxChips">
          <FrameworkChips />
        </Slot>
      </Comparison>
    </>
  )
}

export function InputOTPExamples() {
  return (
    <>
      <Comparison title="Length · maxLength" columns={3}>
        <Slot label="maxLength={6} with separator">
          <InputOTP maxLength={6} aria-label="Verification code">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Slot>
        <Slot label="maxLength={4}">
          <InputOTP maxLength={4} aria-label="Verification code">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Slot>
      </Comparison>
      <Comparison title="State (maxLength={4})" columns={3}>
        <Slot label="defaultValue">
          <InputOTP
            maxLength={4}
            aria-label="Verification code"
            defaultValue="12"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Slot>
        <Slot label="disabled">
          <InputOTP maxLength={4} aria-label="Verification code" disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Slot>
        <Slot label="aria-invalid">
          <InputOTP maxLength={4} aria-label="Verification code" aria-invalid>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Slot>
      </Comparison>
    </>
  )
}

export function InputGroupExamples() {
  return (
    <>
      <Comparison title="Addon placement · align" columns={4}>
        {variants.inputGroup.addonAlign.map((align) => (
          <Slot key={align} label={`align="${align}"`} layout="stretch">
            <InputGroup>
              <InputGroupInput
                aria-label="Email"
                placeholder="ada@example.com"
              />
              <InputGroupAddon align={align}>
                <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />
                <InputGroupText>Email</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Button size · InputGroupButton size" columns={4}>
        {variants.inputGroup.buttonSize.map((size) => (
          <Slot key={size} label={`size="${size}"`} layout="stretch">
            <InputGroup>
              <InputGroupInput
                aria-label="Invite link"
                defaultValue="example.com/invite"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton size={size} aria-label="Copy">
                  <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
                  {size.startsWith("icon") ? null : "Copy"}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={4}>
        <Slot label="InputGroupText prefix + suffix" layout="stretch">
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>$</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Price" placeholder="0.00" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>USD</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </Slot>
        <Slot label="Kbd addon" layout="stretch">
          <InputGroup>
            <InputGroupInput aria-label="Search" placeholder="Search…" />
            <InputGroupAddon align="inline-end">
              <Kbd>⌘K</Kbd>
            </InputGroupAddon>
          </InputGroup>
        </Slot>
        <Slot label="InputGroupTextarea" layout="stretch">
          <InputGroup>
            <InputGroupTextarea
              aria-label="Prompt"
              placeholder="Ask anything…"
            />
            <InputGroupAddon align="block-end">
              <InputGroupButton
                size="icon-xs"
                variant="outline"
                aria-label="Add file"
              >
                <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
              </InputGroupButton>
              <InputGroupButton size="xs" variant="default" className="ml-auto">
                Send
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Slot>
        <Slot label="aria-invalid" layout="stretch">
          <InputGroup>
            <InputGroupInput
              aria-label="Email"
              placeholder="ada@example.com"
              aria-invalid
            />
            <InputGroupAddon align="inline-end">
              <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
            </InputGroupAddon>
          </InputGroup>
        </Slot>
      </Comparison>
    </>
  )
}

export function FieldExamples() {
  return (
    <>
      <Comparison title="Orientation · orientation" columns={3}>
        {variants.field.orientation.map((orientation) => (
          <Slot
            key={orientation}
            label={`orientation="${orientation}"`}
            layout="stretch"
          >
            <Field orientation={orientation}>
              <FieldContent>
                <FieldLabel htmlFor={`field-${orientation}`}>
                  Username
                </FieldLabel>
                <FieldDescription>Your public name.</FieldDescription>
              </FieldContent>
              <Input id={`field-${orientation}`} placeholder="ada" />
            </Field>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Legend · FieldLegend variant" columns={3}>
        {variants.field.legendVariant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <FieldSet>
              <FieldLegend variant={variant}>Notifications</FieldLegend>
              <FieldDescription>
                Choose what we email you about.
              </FieldDescription>
              <FieldGroup className="gap-3">
                <Field orientation="horizontal">
                  <Checkbox id={`legend-${variant}-1`} defaultChecked />
                  <FieldLabel htmlFor={`legend-${variant}-1`}>
                    Mentions
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id={`legend-${variant}-2`} />
                  <FieldLabel htmlFor={`legend-${variant}-2`}>
                    Weekly digest
                  </FieldLabel>
                </Field>
              </FieldGroup>
            </FieldSet>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={3}>
        <Slot label="FieldError + data-invalid" layout="stretch">
          <Field data-invalid>
            <FieldLabel htmlFor="field-error">Email</FieldLabel>
            <Input id="field-error" defaultValue="ada@" aria-invalid />
            <FieldError>Enter a complete email address.</FieldError>
          </Field>
        </Slot>
        <Slot label="FieldSeparator" layout="stretch">
          <FieldGroup>
            <Field>
              <Input aria-label="Email" placeholder="ada@example.com" />
            </Field>
            <FieldSeparator>or</FieldSeparator>
            <Field>
              <Input aria-label="Phone" placeholder="+1 555 0100" />
            </Field>
          </FieldGroup>
        </Slot>
        <Slot label="FieldLabel choice card" layout="stretch">
          <RadioGroup defaultValue="pro" aria-label="Plan">
            {["Starter", "Pro"].map((plan) => (
              <FieldLabel key={plan} htmlFor={`plan-${plan}`}>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>{plan}</FieldTitle>
                    <FieldDescription>
                      {plan === "Pro"
                        ? "For growing teams."
                        : "For one person."}
                    </FieldDescription>
                  </FieldContent>
                  <RadioGroupItem
                    id={`plan-${plan}`}
                    value={plan.toLowerCase()}
                  />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </Slot>
      </Comparison>
    </>
  )
}

export function CalendarExamples() {
  return (
    <>
      <Comparison title="Selection · mode" columns={3}>
        <Slot label='mode="single"'>
          <Calendar mode="single" defaultValue={SAMPLE_DATE} />
        </Slot>
        <Slot label='mode="multiple"'>
          <Calendar
            mode="multiple"
            defaultValue={["2026-10-06", "2026-10-14", "2026-10-22"]}
          />
        </Slot>
        <Slot label='mode="range"'>
          <Calendar mode="range" defaultValue={SAMPLE_RANGE} />
        </Slot>
      </Comparison>
      <Comparison title="Caption · captionLayout" columns={3}>
        {variants.calendar.captionLayout.map((captionLayout) => (
          <Slot key={captionLayout} label={`captionLayout="${captionLayout}"`}>
            <Calendar
              captionLayout={captionLayout}
              defaultValue={SAMPLE_DATE}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Months · months" columns={3}>
        <Slot label="months={2}">
          <Calendar mode="range" months={2} defaultValue={SAMPLE_RANGE} />
        </Slot>
      </Comparison>
      <Comparison title="State" columns={3}>
        <Slot label="disabled">
          <Calendar defaultValue={SAMPLE_DATE} disabled />
        </Slot>
        <Slot label="min / max">
          <Calendar
            defaultValue={SAMPLE_DATE}
            min="2026-10-05"
            max="2026-10-24"
          />
        </Slot>
      </Comparison>
    </>
  )
}
