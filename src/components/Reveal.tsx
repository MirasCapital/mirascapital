"use client"

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { EASE_OUT } from "@/lib/motion"

/**
 * Scroll-reveal wrapper. Fades + lifts its children into place the first time
 * they enter the viewport, then leaves them alone. Under reduced motion the
 * lift is dropped but a short fade remains (fewer, gentler animations — not
 * none). Only the transition branches on the preference: the initial state
 * must not, because the server can't know it and branching causes a
 * hydration mismatch. The lift uses a full `transform` string rather than
 * Motion's `y` shorthand so it runs off the main thread while the hero video
 * loads.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  once = true,
  amount = 0.3,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  // `once={false}` lets the content animate back out when its stage leaves the
  // viewport and in again on return — the in/out feel of the snap-paged layout.
  once?: boolean
  amount?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, transform: `translateY(${y}px)` }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once, amount }}
      transition={
        reduce
          ? { duration: 0, opacity: { duration: 0.2, ease: "easeOut" } }
          : { duration: 0.6, delay, ease: EASE_OUT }
      }
    >
      {children}
    </motion.div>
  )
}
