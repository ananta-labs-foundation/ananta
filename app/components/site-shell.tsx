'use client'

import { usePathname } from 'next/navigation'
import { Navbar } from 'app/components/nav'
import Footer from 'app/components/footer'

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(' ')

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const atelierLanding = pathname === '/atelier'

  return (
    <div
      className={cx(
        'mx-auto mt-8 w-full min-w-0 max-w-4xl px-4 sm:px-6',
        'min-h-0 flex-1 flex flex-col',
        atelierLanding && 'overflow-hidden'
      )}
    >
      <main
        className={cx(
          'mt-6 flex min-w-0 flex-col',
          atelierLanding
            ? 'min-h-0 flex-1 overflow-hidden'
            : 'min-h-0 flex-auto'
        )}
      >
        <Navbar compact={atelierLanding} />
        <div
          className={cx(
            atelierLanding &&
              'flex min-h-0 flex-1 flex-col overflow-hidden'
          )}
        >
          {children}
        </div>
        {!atelierLanding ? <Footer /> : null}
      </main>
    </div>
  )
}
