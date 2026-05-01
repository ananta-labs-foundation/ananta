import { siteName } from 'app/site'
import { WaitlistForm } from './waitlist-form'

export const metadata = {
  title: 'Atelier',
  description: `An intelligent workspace from ${siteName}. Join the waitlist.`,
}

export default function Page() {
  return (
    <section className="flex min-h-0 flex-1 flex-col items-start justify-center overflow-hidden pb-8">
      <header className="min-w-0 w-full max-w-2xl">
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          Atelier
        </p>
        <h1 className="mx-auto mt-2 max-w-2xl font-semibold text-3xl tracking-tighter sm:text-4xl">
          Intelligent Workspace to provide maximum leverage for knowledge work.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          A single place for research, planning, and execution bringing together generative interface, intelligent agents and persistent memory to enable maximum leverage for knowledge work.
        </p>
        <WaitlistForm />
      </header>
    </section>
  )
}
