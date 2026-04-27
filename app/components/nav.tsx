import Link from 'next/link'

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(' ')

const navItems = {
  '/': {
    name: 'Home',
  },
  '/manifesto': {
    name: 'Manifesto',
  },
  '/atelier': {
    name: 'Atelier',
  },
  '/contribute': {
    name: 'Contribute',
  }
}

export function Navbar({ compact }: { compact?: boolean } = {}) {
  return (
    <aside
      className={cx(
        '-ml-[8px] tracking-tight',
        compact ? 'mb-8' : 'mb-16'
      )}
    >
      <div className="lg:sticky lg:top-20">
        <nav
          className="flex flex-row items-start relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <Link
                  key={path}
                  href={path}
                  className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1"
                >
                  {name}
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
