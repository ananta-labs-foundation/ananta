import { siteName } from 'app/site'
import { WaitlistForm } from './waitlist-form'

export const metadata = {
  title: 'Atelier',
  description: `An intelligent workspace from ${siteName}. Join the waitlist.`,
}

export default function Page() {
  return (
    <section className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden pb-8">
      <header className="min-w-0">
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          Atelier
        </p>
        <h1 className="mt-2 max-w-2xl font-semibold text-3xl tracking-tighter sm:text-4xl">
          An intelligent workspace for the next generation of knowledge workers.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          A calm surface for research, planning, and execution. Rethinking knowledge work from the ground up, centered around abundant intelligence & maximum leverage.
        </p>
        <WaitlistForm />
      </header>
    </section>
  )
}
