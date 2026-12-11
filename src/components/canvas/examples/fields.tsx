import * as React from "react"

import { ColorPicker, ColorPickerPanel } from "@/components/ui/color-picker"
import { DatePicker } from "@/components/ui/date-picker"
import { NumberInput } from "@/components/ui/number-input"
import { OtpInput, type OtpStatus } from "@/components/ui/otp-input"
import { Rating } from "@/components/ui/rating"
import { TagInput } from "@/components/ui/tag-input"
import { TextArea } from "@/components/ui/text-area"
import { TextField } from "@/components/ui/text-field"
import { TimePicker } from "@/components/ui/time-picker"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"
import { people } from "@/components/canvas/examples/fixtures"

// Every date in the samples is fixed, so the examples look the same on
// every day.
const TODAY = new Date(2026, 9, 16)
const SAMPLE_DAY = new Date(2026, 9, 21)

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6

const LONG_NOTE =
  "Thanks for the quick review. I moved the launch to Thursday so the docs team has one more day. The release notes are in the shared folder, and the changelog is ready for a final read."

const brandColors = [
  { value: "#0190fe", label: "Blue" },
  { value: "#16a34a", label: "Green" },
  { value: "#f59e0b", label: "Amber" },
  { value: "#e11d48", label: "Rose" },
  { value: "#7c3aed", label: "Violet" },
  { value: "#111111", label: "Black" },
]

const teammates = people.slice(0, 3).map((person) => person.name)

export function TextFieldExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={3}>
        {variants.textField.size.map((size) => (
          <Slot key={size} label={`size="${size}"`} layout="stretch">
            <TextField
              size={size}
              label="Email"
              placeholder="ada@example.com"
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="enabled" layout="stretch">
          <TextField label="Email" defaultValue="ada@example.com" />
        </Slot>
        <Slot label="disabled" layout="stretch">
          <TextField label="Email" defaultValue="ada@example.com" disabled />
        </Slot>
        <Slot label="readOnly" layout="stretch">
          <TextField label="Email" defaultValue="ada@example.com" readOnly />
        </Slot>
        <Slot label="error" layout="stretch">
          <TextField
            label="Email"
            defaultValue="ada@example.com"
            error="This email is already in use."
          />
        </Slot>
      </Comparison>
      <Comparison title="Label extras · hint / optional" columns={3}>
        <Slot label="label only" layout="stretch">
          <TextField label="Display name" defaultValue="Ada Lovelace" />
        </Slot>
        <Slot label="hint" layout="stretch">
          <TextField
            label="Display name"
            defaultValue="Ada Lovelace"
            hint="Shown on your profile and in comments."
          />
        </Slot>
        <Slot label="optional" layout="stretch">
          <TextField
            label="Display name"
            defaultValue="Ada Lovelace"
            optional
          />
        </Slot>
      </Comparison>
      <Comparison title="Adornments · prefix / suffix" columns={4}>
        <Slot label="none" layout="stretch">
          <TextField label="Workspace URL" defaultValue="ada" />
        </Slot>
        <Slot label='prefix="https://"' layout="stretch">
          <TextField
            label="Workspace URL"
            defaultValue="ada"
            prefix="https://"
          />
        </Slot>
        <Slot label='suffix=".acme.app"' layout="stretch">
          <TextField
            label="Workspace URL"
            defaultValue="ada"
            suffix=".acme.app"
          />
        </Slot>
        <Slot label="prefix + suffix" layout="stretch">
          <TextField
            label="Workspace URL"
            defaultValue="ada"
            prefix="https://"
            suffix=".acme.app"
          />
        </Slot>
      </Comparison>
      <Comparison title="Actions · clearable / copyable" columns={3}>
        <Slot label="none" layout="stretch">
          <TextField label="Invite link" defaultValue="acme.app/invite/7f3k" />
        </Slot>
        <Slot label="clearable" layout="stretch">
          <TextField
            label="Invite link"
            defaultValue="acme.app/invite/7f3k"
            clearable
          />
        </Slot>
        <Slot label="copyable" layout="stretch">
          <TextField
            label="Invite link"
            defaultValue="acme.app/invite/7f3k"
            copyable
          />
        </Slot>
      </Comparison>
      <Comparison title="Counter · counter (maxLength={40})" columns={3}>
        <Slot label="counter={false}" layout="stretch">
          <TextField
            label="Title"
            defaultValue="Quarterly review"
            maxLength={40}
          />
        </Slot>
        <Slot label="counter" layout="stretch">
          <TextField
            label="Title"
            defaultValue="Quarterly review"
            maxLength={40}
            counter
          />
        </Slot>
      </Comparison>
      <Comparison title="Type · type" columns={3}>
        <Slot label='type="text"' layout="stretch">
          <TextField label="Password" type="text" defaultValue="hunter22" />
        </Slot>
        <Slot label='type="password"' layout="stretch">
          <TextField label="Password" type="password" defaultValue="hunter22" />
        </Slot>
      </Comparison>
    </>
  )
}

export function TextAreaExamples() {
  return (
    <>
      <Comparison title="State" columns={4}>
        <Slot label="enabled" layout="stretch">
          <TextArea label="Message" placeholder="Write a message…" />
        </Slot>
        <Slot label="disabled" layout="stretch">
          <TextArea label="Message" placeholder="Write a message…" disabled />
        </Slot>
        <Slot label="readOnly" layout="stretch">
          <TextArea label="Message" defaultValue={LONG_NOTE} readOnly />
        </Slot>
        <Slot label="error" layout="stretch">
          <TextArea
            label="Message"
            placeholder="Write a message…"
            error="Write a message before you send."
          />
        </Slot>
      </Comparison>
      <Comparison title="Height · minRows" columns={3}>
        {[2, 3, 5].map((minRows) => (
          <Slot key={minRows} label={`minRows={${minRows}}`} layout="stretch">
            <TextArea
              label="Message"
              placeholder="Write a message…"
              minRows={minRows}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Growth · maxRows" columns={3}>
        {[3, 6].map((maxRows) => (
          <Slot key={maxRows} label={`maxRows={${maxRows}}`} layout="stretch">
            <TextArea
              label="Message"
              defaultValue={LONG_NOTE}
              minRows={2}
              maxRows={maxRows}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Counter · counter (maxLength={280})" columns={3}>
        <Slot label="counter={false}" layout="stretch">
          <TextArea label="Bio" defaultValue={LONG_NOTE} maxLength={280} />
        </Slot>
        <Slot label="counter" layout="stretch">
          <TextArea
            label="Bio"
            defaultValue={LONG_NOTE}
            maxLength={280}
            counter
          />
        </Slot>
      </Comparison>
      <Comparison title="Expand · expandable" columns={3}>
        <Slot label="expandable={false}" layout="stretch">
          <TextArea label="Notes" defaultValue={LONG_NOTE} />
        </Slot>
        <Slot label="expandable" layout="stretch">
          <TextArea label="Notes" defaultValue={LONG_NOTE} expandable />
        </Slot>
      </Comparison>
    </>
  )
}

// The error message and the success pill show when `status` changes, not
// on the first render. Each preview starts at "idle" and then moves to the
// status it shows.
function OtpStatusPreview({ status }: { status: OtpStatus }) {
  const [shown, setShown] = React.useState<OtpStatus>("idle")

  React.useEffect(() => {
    const timer = window.setTimeout(() => setShown(status), 300)
    return () => window.clearTimeout(timer)
  }, [status])

  return <OtpInput defaultValue="482913" status={shown} clearOnError={false} />
}

export function OtpInputExamples() {
  return (
    <>
      <Comparison title="Length · length" columns={3}>
        {[4, 6, 8].map((length) => (
          <Slot key={length} label={`length={${length}}`}>
            <OtpInput length={length} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Separator · separator" columns={3}>
        <Slot label="separator={false}">
          <OtpInput defaultValue="482" />
        </Slot>
        <Slot label="separator">
          <OtpInput defaultValue="482" separator />
        </Slot>
        <Slot label="separator={2}">
          <OtpInput defaultValue="482" separator={2} />
        </Slot>
      </Comparison>
      <Comparison title="Characters · numeric" columns={3}>
        <Slot label="numeric (default)">
          <OtpInput defaultValue="48K2" />
        </Slot>
        <Slot label="numeric={false}">
          <OtpInput defaultValue="48K2" numeric={false} />
        </Slot>
      </Comparison>
      <Comparison title="Status · status" columns={4}>
        {variants.otpInput.status.map((status) => (
          <Slot key={status} label={`status="${status}"`}>
            <OtpStatusPreview status={status} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Alignment · align" columns={3}>
        {variants.otpInput.align.map((align) => (
          <Slot key={align} label={`align="${align}"`} layout="stretch">
            <OtpInput
              align={align}
              length={4}
              onResend={() => {}}
              resendIn={0}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Resend · resendIn (with onResend)" columns={3}>
        <Slot label="resendIn={0}">
          <OtpInput onResend={() => {}} resendIn={0} />
        </Slot>
        <Slot label="resendIn={30}">
          <OtpInput onResend={() => {}} resendIn={30} />
        </Slot>
      </Comparison>
      <Comparison title="State" columns={3}>
        <Slot label="enabled">
          <OtpInput defaultValue="482" />
        </Slot>
        <Slot label="disabled">
          <OtpInput defaultValue="482" disabled />
        </Slot>
      </Comparison>
    </>
  )
}

export function NumberInputExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={3}>
        {variants.numberInput.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <NumberInput size={size} label="Seats" defaultValue={12} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="enabled">
          <NumberInput label="Seats" defaultValue={12} />
        </Slot>
        <Slot label="disabled">
          <NumberInput label="Seats" defaultValue={12} disabled />
        </Slot>
        <Slot label="readOnly">
          <NumberInput label="Seats" defaultValue={12} readOnly />
        </Slot>
        <Slot label="error">
          <NumberInput
            label="Seats"
            defaultValue={12}
            error="Your plan has 10 seats."
          />
        </Slot>
      </Comparison>
      <Comparison title="Limits · min / max" columns={3}>
        <Slot label="no limits">
          <NumberInput label="Seats" defaultValue={10} />
        </Slot>
        <Slot label="min={1} max={10}">
          <NumberInput label="Seats" defaultValue={10} min={1} max={10} />
        </Slot>
      </Comparison>
      <Comparison title="Step · step" columns={3}>
        {[1, 5, 0.5].map((step) => (
          <Slot key={step} label={`step={${step}}`}>
            <NumberInput label="Weight (kg)" defaultValue={20} step={step} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Affixes · prefix / unit" columns={4}>
        <Slot label="none">
          <NumberInput label="Budget" defaultValue={250} />
        </Slot>
        <Slot label='prefix="$"'>
          <NumberInput label="Budget" defaultValue={250} prefix="$" />
        </Slot>
        <Slot label='unit="USD"'>
          <NumberInput label="Budget" defaultValue={250} unit="USD" />
        </Slot>
        <Slot label="prefix + unit">
          <NumberInput
            label="Budget"
            defaultValue={250}
            prefix="$"
            unit="USD"
          />
        </Slot>
      </Comparison>
      <Comparison title="Format · formatOptions" columns={3}>
        <Slot label="default">
          <NumberInput
            label="Discount"
            defaultValue={0.25}
            step={0.05}
            locale="en-US"
          />
        </Slot>
        <Slot label='{ style: "percent" }'>
          <NumberInput
            label="Discount"
            defaultValue={0.25}
            step={0.05}
            locale="en-US"
            formatOptions={{ style: "percent" }}
          />
        </Slot>
      </Comparison>
      <Comparison title="Locale · locale" columns={3}>
        {["en-US", "de-DE", "fr-FR"].map((locale) => (
          <Slot key={locale} label={`locale="${locale}"`}>
            <NumberInput label="Amount" defaultValue={1234.5} locale={locale} />
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

export function TagInputExamples() {
  return (
    <>
      <Comparison title="State" columns={3}>
        <Slot label="enabled" layout="stretch">
          <TagInput
            label="Labels"
            defaultValue={["design", "frontend"]}
            placeholder="Add a label…"
          />
        </Slot>
        <Slot label="disabled" layout="stretch">
          <TagInput
            label="Labels"
            defaultValue={["design", "frontend"]}
            placeholder="Add a label…"
            disabled
          />
        </Slot>
        <Slot label="error" layout="stretch">
          <TagInput
            label="Labels"
            defaultValue={["design", "frontend"]}
            placeholder="Add a label…"
            error="Add one more label."
          />
        </Slot>
      </Comparison>
      <Comparison title="Limit · max" columns={3}>
        <Slot label="no max" layout="stretch">
          <TagInput
            label="Labels"
            defaultValue={["design", "frontend", "bug"]}
            placeholder="Add a label…"
          />
        </Slot>
        <Slot label="max={3}" layout="stretch">
          <TagInput
            label="Labels"
            defaultValue={["design", "frontend", "bug"]}
            placeholder="Add a label…"
            max={3}
          />
        </Slot>
      </Comparison>
      <Comparison title="Chips · avatar" columns={3}>
        <Slot label="avatar={false}" layout="stretch">
          <TagInput
            label="Reviewers"
            defaultValue={teammates}
            placeholder="Add a person…"
          />
        </Slot>
        <Slot label="avatar" layout="stretch">
          <TagInput
            label="Reviewers"
            defaultValue={teammates}
            placeholder="Add a person…"
            avatar
          />
        </Slot>
      </Comparison>
    </>
  )
}

export function DatePickerExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={3}>
        {variants.datePicker.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <DatePicker
              size={size}
              label="Due date"
              defaultValue={SAMPLE_DAY}
              today={TODAY}
              locale="en-US"
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="empty">
          <DatePicker
            label="Due date"
            placeholder="Pick a date"
            today={TODAY}
            locale="en-US"
          />
        </Slot>
        <Slot label="defaultValue">
          <DatePicker
            label="Due date"
            placeholder="Pick a date"
            defaultValue={SAMPLE_DAY}
            today={TODAY}
            locale="en-US"
          />
        </Slot>
        <Slot label="disabled">
          <DatePicker
            label="Due date"
            placeholder="Pick a date"
            defaultValue={SAMPLE_DAY}
            today={TODAY}
            locale="en-US"
            disabled
          />
        </Slot>
        <Slot label="error">
          <DatePicker
            label="Due date"
            placeholder="Pick a date"
            today={TODAY}
            locale="en-US"
            error="Pick a due date."
          />
        </Slot>
      </Comparison>
      <Comparison title="Limits · min / max" columns={3}>
        <Slot label="no limits">
          <DatePicker
            label="Due date"
            defaultValue={SAMPLE_DAY}
            today={TODAY}
            locale="en-US"
          />
        </Slot>
        <Slot label="min / max">
          <DatePicker
            label="Due date"
            defaultValue={SAMPLE_DAY}
            today={TODAY}
            locale="en-US"
            min={new Date(2026, 9, 16)}
            max={new Date(2026, 9, 30)}
          />
        </Slot>
        <Slot label="isDateDisabled (weekends)">
          <DatePicker
            label="Due date"
            defaultValue={SAMPLE_DAY}
            today={TODAY}
            locale="en-US"
            isDateDisabled={isWeekend}
          />
        </Slot>
      </Comparison>
      <Comparison title="Week start · weekStartsOn" columns={3}>
        {([0, 1] as const).map((weekStartsOn) => (
          <Slot key={weekStartsOn} label={`weekStartsOn={${weekStartsOn}}`}>
            <DatePicker
              label="Due date"
              defaultValue={SAMPLE_DAY}
              today={TODAY}
              locale="en-US"
              weekStartsOn={weekStartsOn}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Format · locale" columns={3}>
        {["en-US", "de-DE", "ja-JP"].map((locale) => (
          <Slot key={locale} label={`locale="${locale}"`}>
            <DatePicker
              label="Due date"
              defaultValue={SAMPLE_DAY}
              today={TODAY}
              locale={locale}
            />
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

export function TimePickerExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={3}>
        {variants.timePicker.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <TimePicker
              size={size}
              label="Start time"
              defaultValue="09:30"
              hourCycle={24}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={4}>
        <Slot label="empty">
          <TimePicker label="Start time" hourCycle={24} />
        </Slot>
        <Slot label="defaultValue">
          <TimePicker label="Start time" defaultValue="09:30" hourCycle={24} />
        </Slot>
        <Slot label="disabled">
          <TimePicker
            label="Start time"
            defaultValue="09:30"
            hourCycle={24}
            disabled
          />
        </Slot>
        <Slot label="error">
          <TimePicker
            label="Start time"
            hourCycle={24}
            error="Pick a start time."
          />
        </Slot>
      </Comparison>
      <Comparison title="Hours · hourCycle" columns={3}>
        {variants.timePicker.hourCycle.map((hourCycle) => (
          <Slot key={hourCycle} label={`hourCycle={${hourCycle}}`}>
            <TimePicker
              label="Start time"
              defaultValue="21:30"
              hourCycle={hourCycle}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="List step · step" columns={3}>
        {[15, 30, 60].map((step) => (
          <Slot key={step} label={`step={${step}}`}>
            <TimePicker
              label="Start time"
              defaultValue="09:00"
              hourCycle={24}
              step={step}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Limits · min / max" columns={3}>
        <Slot label="no limits">
          <TimePicker label="Start time" defaultValue="09:00" hourCycle={24} />
        </Slot>
        <Slot label='min="09:00" max="17:00"'>
          <TimePicker
            label="Start time"
            defaultValue="09:00"
            hourCycle={24}
            min="09:00"
            max="17:00"
          />
        </Slot>
      </Comparison>
    </>
  )
}

export function ColorPickerExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={3}>
        {variants.colorPicker.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <ColorPicker
              size={size}
              label="Brand color"
              defaultValue="#0190fe"
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={3}>
        <Slot label="enabled">
          <ColorPicker label="Brand color" defaultValue="#0190fe" />
        </Slot>
        <Slot label="disabled">
          <ColorPicker label="Brand color" defaultValue="#0190fe" disabled />
        </Slot>
      </Comparison>
      <Comparison title="Value text · showValue" columns={3}>
        <Slot label="showValue (default)">
          <ColorPicker label="Brand color" defaultValue="#0190fe" />
        </Slot>
        <Slot label="showValue={false}">
          <ColorPicker
            label="Brand color"
            defaultValue="#0190fe"
            showValue={false}
          />
        </Slot>
      </Comparison>
      <Comparison title="Opacity · alpha" columns={3}>
        <Slot label="alpha={false}">
          <ColorPicker label="Overlay color" defaultValue="#0190fecc" />
        </Slot>
        <Slot label="alpha">
          <ColorPicker label="Overlay color" defaultValue="#0190fecc" alpha />
        </Slot>
      </Comparison>
      <Comparison title="Presets · presets" columns={3}>
        <Slot label="no presets">
          <ColorPicker label="Brand color" defaultValue="#0190fe" />
        </Slot>
        <Slot label="presets">
          <ColorPicker
            label="Brand color"
            defaultValue="#0190fe"
            presets={brandColors}
          />
        </Slot>
      </Comparison>
      <Comparison title="Side · side" columns={3}>
        {variants.colorPicker.side.map((side) => (
          <Slot key={side} label={`side="${side}"`}>
            <ColorPicker
              label="Brand color"
              defaultValue="#0190fe"
              side={side}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Align · align" columns={3}>
        {variants.colorPicker.align.map((align) => (
          <Slot key={align} label={`align="${align}"`}>
            <ColorPicker
              label="Brand color"
              defaultValue="#0190fe"
              align={align}
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Inline panel · ColorPickerPanel" columns={3}>
        {/* w-58 (232px) is the panel's own width. Inline, the panel fills
            its wrapper, and the centred slot would shrink it to nothing. */}
        <Slot label="ColorPickerPanel">
          <ColorPickerPanel
            className="w-58"
            aria-label="Brand color"
            defaultValue="#0190fe"
          />
        </Slot>
        <Slot label="ColorPickerPanel alpha">
          <ColorPickerPanel
            className="w-58"
            aria-label="Brand color"
            defaultValue="#0190fe"
            alpha
          />
        </Slot>
        <Slot label="ColorPickerPanel presets">
          <ColorPickerPanel
            className="w-58"
            aria-label="Brand color"
            defaultValue="#0190fe"
            presets={brandColors}
          />
        </Slot>
      </Comparison>
    </>
  )
}

export function RatingExamples() {
  return (
    <>
      <Comparison title="Variant · variant" columns={3}>
        {variants.rating.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            {variant === "thumbs" ? (
              <Rating variant="thumbs" aria-label="Answer rating" />
            ) : (
              <Rating variant="stars" aria-label="Answer rating" />
            )}
          </Slot>
        ))}
      </Comparison>
      <Comparison title='Size · size (variant="stars")' columns={3}>
        {variants.rating.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Rating size={size} aria-label="Recipe rating" defaultValue={4} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title='Size · size (variant="thumbs")' columns={3}>
        {variants.rating.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <Rating
              variant="thumbs"
              size={size}
              aria-label="Answer rating"
              defaultValue="up"
            />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Count · max" columns={3}>
        {[3, 5, 10].map((max) => (
          <Slot key={max} label={`max={${max}}`}>
            <Rating max={max} aria-label="Recipe rating" defaultValue={3} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State" columns={3}>
        <Slot label="enabled">
          <Rating aria-label="Recipe rating" defaultValue={4} />
        </Slot>
        <Slot label="disabled">
          <Rating aria-label="Recipe rating" defaultValue={4} disabled />
        </Slot>
        <Slot label="readOnly (value={4.5})">
          <Rating aria-label="Recipe rating" value={4.5} readOnly />
        </Slot>
      </Comparison>
    </>
  )
}
