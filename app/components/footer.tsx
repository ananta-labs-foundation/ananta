import Link from 'next/link'
import { siteDescription, siteName } from 'app/site'

export default function Footer() {
  return (
    <footer className="mb-16 mt-16">
      <p className="max-w-prose text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {siteDescription}
      </p>
      <div className="mt-6 flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteName}</p>
        <Link
          href="/rss"
          className="w-fit transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
        >
          RSS feed
        </Link>
      </div>
    </footer>
  )
}
