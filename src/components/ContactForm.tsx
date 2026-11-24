"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  CheckCircle,
  CircleNotch,
  WarningCircle,
} from "@phosphor-icons/react"
import { EASE_OUT } from "@/lib/motion"

const ACCESS_KEY = "087fba1e-6e92-4fc4-9e2d-1d626a0bea5e"

type Status = "idle" | "sending" | "ok" | "error"

const inputClass =
  "peer w-full rounded-sm border border-cloud/20 bg-cloud/[0.035] px-4 pb-3 pt-7 text-[15px] text-cloud outline-none transition-[background-color,border-color,box-shadow] duration-200 hover:border-cloud/32 focus:border-accent/80 focus:bg-cloud/[0.055] focus:ring-2 focus:ring-accent/15"
// Floating label. It is always laid out at 15px from the field's top-left and
// moves between states with translate + scale only, so the animation never
// triggers layout. Floated: 10px down, scaled to 0.67rem (10.72 / 15 = 0.7147).
// The resting (empty) offset differs per field, so each field adds its own
// `peer-placeholder-shown:translate-y-*`.
const labelClass =
  "pointer-events-none absolute left-4 top-0 origin-top-left translate-y-2.5 scale-[0.7147] text-[15px] font-medium tracking-[0.02em] text-cloud/62 transition-[color,translate,scale] duration-200 ease-out peer-placeholder-shown:scale-100 peer-placeholder-shown:font-normal peer-placeholder-shown:text-cloud/62 peer-focus:translate-y-2.5 peer-focus:scale-[0.7147] peer-focus:font-medium peer-focus:text-accent-bright"

function Field({
  id,
  name,
  type,
  label,
  autoComplete,
}: {
  id: string
  name: string
  type: string
  label: string
  autoComplete: string
}) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        name={name}
        required
        autoComplete={autoComplete}
        placeholder=" "
        className={inputClass}
      />
      {/* 21px centres the 22.5px label line in the 64.5px input. */}
      <label htmlFor={id} className={`${labelClass} peer-placeholder-shown:translate-y-[21px]`}>
        {label}
      </label>
    </div>
  )
}

function MessageField() {
  return (
    <div className="relative">
      <textarea
        id="cf-message"
        name="message"
        required
        rows={5}
        placeholder=" "
        className={`${inputClass} min-h-36 resize-y`}
      />
      <label htmlFor="cf-message" className={`${labelClass} peer-placeholder-shown:translate-y-7`}>
        What are you considering?
      </label>
    </div>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const reduce = useReducedMotion()
  const sending = status === "sending"
  const ok = status === "ok"
  const error = status === "error"

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus("sending")
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      })
      const json = await res.json()
      if (json.success) {
        setStatus("ok")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" aria-busy={sending}>
      <input type="hidden" name="access_key" value={ACCESS_KEY} />
      <input type="hidden" name="subject" value="New Contact Form Submission - Miras Capital" />

      <Field id="cf-name" name="name" type="text" label="Full name" autoComplete="name" />
      <Field id="cf-email" name="email" type="email" label="Email" autoComplete="email" />
      <Field id="cf-mobile" name="mobile" type="tel" label="Mobile" autoComplete="tel" />
      <MessageField />

      <button
        type="submit"
        disabled={sending}
        className="group mt-2 inline-flex w-full items-center justify-center gap-3 rounded-sm bg-accent px-6 py-4 text-sm font-semibold text-ink transition-[background-color,scale,opacity] duration-200 ease-out hover:bg-accent-bright active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {sending ? "Sending" : "Start the conversation"}
        {sending ? (
          <CircleNotch size={18} weight="bold" className="animate-spin" />
        ) : (
          <ArrowRight
            size={18}
            weight="bold"
            className="transition-transform duration-200 ease-out group-hover:translate-x-1"
          />
        )}
      </button>

      {(ok || error) && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={reduce ? false : { opacity: 0, transform: "translateY(6px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className={`flex items-center gap-2.5 rounded-sm border px-4 py-3 text-sm ${
            ok
              ? "border-accent/30 bg-accent/10 text-accent-bright"
              : "border-[#f1957f]/40 bg-[#f1957f]/10 text-[#f4a18d]"
          }`}
        >
          {ok ? (
            <CheckCircle size={18} weight="fill" className="shrink-0" />
          ) : (
            <WarningCircle size={18} weight="fill" className="shrink-0" />
          )}
          <span>
            {ok
              ? "Thanks. We will be in touch shortly."
              : "Something went wrong. Please try again shortly."}
          </span>
        </motion.div>
      )}
    </form>
  )
}
