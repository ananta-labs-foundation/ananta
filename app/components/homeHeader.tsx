'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const navItems = {
  '/manifesto': {
    name: 'Manifesto',
  },
  '/atelier': {
    name: 'Atelier',
  },
  '/contribute': {
    name: 'Contribute',
  },
};

export function HomeHeader() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-4 pb-10 text-white sm:px-8"
      style={{
        paddingTop:
          'var(--home-header-offset, clamp(16rem, 46vh, 28rem))',
      }}
    >
      <div className="w-full max-w-full text-center">
        <h1 className="mb-4 uppercase leading-none font-normal text-[min(9vw,32px)] tracking-[0.28em] sm:tracking-[0.8em] text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.85)]">
          Ananta Intelligence
        </h1>
        <h2 className="mb-4 text-lg text-neutral-300">
          Personal Intelligence for Everybody
        </h2>
        <nav
          aria-label="Site"
          className="pointer-events-auto mx-auto flex w-full max-w-full flex-col items-center justify-center gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-0"
        >
          {Object.entries(navItems).map(([path, { name }]) => (
            <Link
              key={path}
              href={path}
              className="relative inline-flex items-center justify-center gap-2 px-2 py-1 text-sm uppercase text-neutral-200 transition-all hover:cursor-pointer hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4 shrink-0 hover:cursor-pointer" />
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
