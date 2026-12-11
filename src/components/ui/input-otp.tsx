"use client"

import * as React from "react"
import * as OTPInputPrimitive from "@ui-sdk/react/otp-input"
import { cn } from "cn"
import { HugeiconsIcon } from "@hugeicons/react"
import { MinusSignIcon } from "@hugeicons/core-free-icons"

const REGEXP_ONLY_DIGITS = /^\d+$/
const REGEXP_ONLY_CHARS = /^[a-zA-Z]+$/
const REGEXP_ONLY_DIGITS_AND_CHARS = /^[a-zA-Z0-9]+$/

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInputPrimitive.OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInputPrimitive.OTPInput
      className={cn(
        "flex items-center gap-2 has-disabled:opacity-60 data-disabled:cursor-not-allowed data-disabled:opacity-60",
        containerClassName,
        className
      )}
      {...props}
    />
  )
}

function InputOTPGroup({
  className,
  ...props
}: React.ComponentProps<typeof OTPInputPrimitive.OTPInputGroup>) {
  return (
    <OTPInputPrimitive.OTPInputGroup
      className={cn(
        "flex items-center gap-1.5 rounded-md",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  className,
  ...props
}: React.ComponentProps<typeof OTPInputPrimitive.OTPInputSlot>) {
  return (
    <OTPInputPrimitive.OTPInputSlot
      className={cn(
        "relative flex size-9 items-center justify-center rounded-md border-0 bg-input text-sm tabular-nums transition-[background-color,box-shadow] duration-150 ease-out outline-none aria-invalid:ring-1 aria-invalid:ring-destructive data-[active=true]:z-10 data-[active=true]:bg-[color-mix(in_oklab,var(--input)_94%,var(--foreground))] data-[active=true]:ring-2 data-[active=true]:ring-ring data-[active=true]:aria-invalid:ring-destructive pointer-coarse:size-11 pointer-coarse:text-base",
        className
      )}
      render={(slotProps, state) => (
        <div {...slotProps} data-active={state.active ? "true" : undefined} />
      )}
      {...props}
    >
      {(state) => (
        <>
          {state.char}
          {state.hasFakeCaret && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
            </div>
          )}
        </>
      )}
    </OTPInputPrimitive.OTPInputSlot>
  )
}

function InputOTPSeparator({
  ...props
}: React.ComponentProps<typeof OTPInputPrimitive.OTPInputSeparator>) {
  return (
    <OTPInputPrimitive.OTPInputSeparator
      className="flex items-center [&_svg:not([class*='size-'])]:size-4"
      {...props}
    >
      <HugeiconsIcon icon={MinusSignIcon} strokeWidth={2} />
    </OTPInputPrimitive.OTPInputSeparator>
  )
}

export {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
}
