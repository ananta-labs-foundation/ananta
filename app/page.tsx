'use client';

import { MobiusScene } from './components/mobiusScene';
import { HomeHeader } from './components/homeHeader';

export default function Page() {
  return (
    <div
      data-home-layout
      className="fixed inset-0 z-[1] h-dvh max-h-dvh w-full overflow-hidden overscroll-none"
    >
      <div className="absolute inset-0 z-0 flex min-h-0 min-w-0 flex-col">
        <MobiusScene />
      </div>
      <HomeHeader />
    </div>
  );
}
