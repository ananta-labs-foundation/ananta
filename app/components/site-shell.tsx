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
        'mx-4 mt-8 w-full min-w-[720px] max-w-4xl lg:mx-auto',
        'min-h-0 flex-1 flex flex-col',
        atelierLanding && 'overflow-hidden'
      )}
    >
      <main
        className={cx(
          'mt-6 flex min-w-0 flex-col px-2 md:px-0',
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
