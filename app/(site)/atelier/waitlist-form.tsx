'use client'

import { useState, useTransition } from 'react'
import { submitAtelierWaitlist } from './actions'

const inputClass =
  'mt-2 w-full max-w-md rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-neutral-600 dark:focus:ring-neutral-600'

export function WaitlistForm() {
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [pending, startTransition] = useTransition()

  return (
    <form
      className="mx-auto mt-10 w-full max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        setError(null)
        const fd = new FormData(form)
        startTransition(async () => {
          const result = await submitAtelierWaitlist(fd)
          if (result.ok) {
            setDone(true)
            form.reset()
          } else {
            setError(result.message)
          }
        })
      }}
    >
      {done ? (
        <p className="mb-4 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950/50 dark:text-neutral-200">
          You&apos;re on the list. We&apos;ll be in touch.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 w-full max-w-md">
          <label
            htmlFor="waitlist-email"
            className="block text-left text-sm font-medium text-neutral-900 dark:text-neutral-100"
          >
            Email
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={pending || done}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
        <button
          type="submit"
          disabled={pending || done}
          className="w-full shrink-0 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-[opacity,transform] hover:opacity-90 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:opacity-90 sm:w-auto"
        >
          {done ? 'Joined' : pending ? 'Joining…' : 'Join waitlist'}
        </button>
      </div>

      {error ? (
        <p className="mt-3 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}
