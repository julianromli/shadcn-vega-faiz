import type { Transition } from "motion/react"

// Motion values from the tactile-design skill (references/motion.md).
// Springs are written as { bounce, duration }, never stiffness and damping.

// Every segmented toggle's sliding pill: tabs and toggle groups. A low
// bounce keeps the overshoot under a pixel, inside the track's inset.
export const pillSpring: Transition = {
  type: "spring",
  bounce: 0.12,
  duration: 0.4,
}

// A camera pan: no bounce on a camera.
export const cameraSpring = {
  type: "spring",
  bounce: 0,
  duration: 0.5,
} as const

// A switch knob.
export const knobSpring: Transition = {
  type: "spring",
  bounce: 0.2,
  duration: 0.45,
}

// The strong ease-out for anything the user caused.
export const easeOut = [0.23, 1, 0.32, 1] as const

// Reduced motion: a sliding pill becomes a short tween, a knob moves at once.
export const reducedPillTween: Transition = {
  type: "tween",
  duration: 0.15,
  ease: easeOut,
}
export const instant: Transition = { duration: 0 }
