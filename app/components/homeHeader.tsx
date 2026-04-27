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
      className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-8 pb-10"
      style={{
        paddingTop:
          'var(--home-header-offset, clamp(16rem, 46vh, 28rem))',
      }}
    >
      <div className="ml-8 max-w-full text-center">
        <h1 className="mb-4 uppercase leading-none font-normal text-[min(9vw,32px)] tracking-[0.8em]">
          Ananta Intelligence
        </h1>
        <div className="flex flex-col sm:flex-row space-x-0 justify-center items-center pointer-events-auto">
          {Object.entries(navItems).map(([path, { name }]) => (
            <Link
              key={path}
              href={path}
              className="transition-all hover:cursor-pointer hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1 uppercase text-sm flex items-center gap-2"
            >
              <ArrowUpRight className="w-4 h-4 hover:cursor-pointer" />
              {name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
