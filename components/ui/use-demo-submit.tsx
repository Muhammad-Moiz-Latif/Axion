"use client"

import { useState, type FormEvent } from "react"

type Status = "idle" | "sending" | "sent"

/**
 * The site has no backend, so forms resolve locally. This keeps submit from
 * reloading the page and gives people a clear, honest confirmation.
 */
export function useDemoSubmit(sentMessage: string) {
  const [status, setStatus] = useState<Status>("idle")

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === "sending") return
    const form = e.currentTarget
    setStatus("sending")
    window.setTimeout(() => {
      setStatus("sent")
      form.reset()
    }, 700)
  }

  const notice = (
    <p
      role="status"
      aria-live="polite"
      className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
        status === "sent" ? "mt-4 text-emerald-400" : "sr-only"
      }`}
    >
      {status === "sent"
        ? sentMessage
        : status === "sending"
          ? "Sending"
          : ""}
    </p>
  )

  return { status, onSubmit, notice }
}
