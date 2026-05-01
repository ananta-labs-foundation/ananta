'use client'

import { useState, useTransition } from 'react'
import { submitContributeSignal } from './actions'

const categoryDefs = [
  {
    id: 'think',
    label: 'Think',
    desc: 'Join the discussion — products, features, systems, and how this should evolve',
  },
  { id: 'build', label: 'Build', desc: 'Scoped work — Design, Engineering & Research.' },
  {
    id: 'connect',
    label: 'Connect',
    desc: 'Introductions to people, customers, or capital — through your network.',
  },
  { id: 'back', label: 'Back', desc: 'Capital — now or when the time is right.' },
] as const

export function SignalForm() {
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [pending, startTransition] = useTransition()

  return (
    <form
      className="mt-6 border-t border-neutral-200 pt-8 dark:border-neutral-800"
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        setError(null)
        const fd = new FormData(form)
        startTransition(async () => {
          const result = await submitContributeSignal(fd)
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
        <p className="mb-6 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950/50 dark:text-neutral-200">
          Thank you. Your signal is in.
        </p>
      ) : null}

      <div className="space-y-5">
        <div>
          <label
            htmlFor="signal-name"
            className="block text-sm font-medium text-neutral-900 dark:text-neutral-100"
          >
            Name
          </label>
          <input
            id="signal-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            disabled={pending || done}
            className="mt-2 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-neutral-600 dark:focus:ring-neutral-600"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="signal-email"
            className="block text-sm font-medium text-neutral-900 dark:text-neutral-100"
          >
            Email
          </label>
          <input
            id="signal-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={pending || done}
            className="mt-2 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-neutral-600 dark:focus:ring-neutral-600"
            placeholder="you@example.com"
          />
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            Patterns that fit you{' '}
            <span className="font-normal text-neutral-500 dark:text-neutral-500">
              (optional)
            </span>
          </legend>
          <div className="flex flex-col gap-2">
            {categoryDefs.map((c) => (
              <label
                key={c.id}
                className="group flex cursor-pointer items-start gap-3 rounded-lg border border-transparent px-2 py-2 transition-colors hover:border-neutral-200 hover:bg-neutral-50 dark:hover:border-neutral-800 dark:hover:bg-neutral-950/80"
              >
                <input
                  type="checkbox"
                  name="categories"
                  value={c.id}
                  disabled={pending || done}
                  className="mt-1 size-4 shrink-0 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:ring-neutral-600"
                />
                <span>
                  <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {c.label}
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {c.desc}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="signal-how"
            className="block text-sm font-medium text-neutral-900 dark:text-neutral-100"
          >
            How would you like to contribute?{' '}
            <span className="font-normal text-neutral-500 dark:text-neutral-500">
              (optional)
            </span>
          </label>
          <textarea
            id="signal-how"
            name="how"
            rows={3}
            disabled={pending || done}
            className="mt-2 w-full resize-y rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-neutral-600 dark:focus:ring-neutral-600"
            placeholder="Rough edges are fine."
          />
        </div>

        <div>
          <label
            htmlFor="signal-unique"
            className="block text-sm font-medium text-neutral-900 dark:text-neutral-100"
          >
            What part of the manifesto most resonates with you?{' '}
            <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <textarea
            id="signal-unique"
            name="unique"
            rows={4}
            required
            disabled={pending || done}
            className="mt-2 w-full resize-y rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-neutral-600 dark:focus:ring-neutral-600"
            placeholder="A line, an idea, a principle — whatever hit you hardest."
          />
        </div>
      </div>

      {error ? (
        <p
          className="mt-6 text-sm text-red-600 dark:text-red-400"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6">
        <button
          type="submit"
          disabled={pending || done}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-[opacity,transform] hover:opacity-90 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:opacity-90"
        >
          {done ? 'Sent' : pending ? 'Sending…' : 'Leave Your Signal'}
        </button>
      </div>
    </form>
  )
}
